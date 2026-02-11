import List "mo:core/List";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Properly initialize AccessControl
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types
  public type ParentRole = {
    #mom;
    #dad;
    #other;
  };

  public type Location = {
    state : Text;
    city : ?Text;
  };

  public type UserProfile = {
    displayName : Text;
    parentRole : ParentRole;
    location : Location;
    available : Bool;
  };

  let profiles = Map.empty<Principal, UserProfile>();
  let lastActiveMap = Map.empty<Principal, Time.Time>();

  // Required profile functions for frontend integration
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    profiles.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    profiles.add(caller, profile);
    lastActiveMap.add(caller, Time.now());
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    profiles.get(user);
  };

  // Legacy functions kept for backward compatibility with proper authorization
  public shared ({ caller }) func saveProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    profiles.add(caller, profile);
    lastActiveMap.add(caller, Time.now());
  };

  public query ({ caller }) func getProfile(_target : Principal) : async ?UserProfile {
    if (caller != _target and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    profiles.get(_target);
  };

  // Limit active users to last 5 minutes
  func isRecentlyActive(lastActive : Time.Time) : Bool {
    let fiveMinutesNanos = 300_000_000_000;
    Time.now() - lastActive < fiveMinutesNanos;
  };

  public type ActiveUser = {
    principal : Principal;
    profile : UserProfile;
  };

  // Sort active users by availability
  func compareActiveUsers(a : ActiveUser, b : ActiveUser) : Order.Order {
    switch (profiles.get(a.principal), profiles.get(b.principal)) {
      case (?{ available = true }, ?{ available = false }) { #less };
      case (?{ available = false }, ?{ available = true }) { #greater };
      // Fallback to original order
      case (_) { #equal };
    };
  };

  public query ({ caller }) func getActiveUsers() : async [ActiveUser] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view active users");
    };

    let activeProfiles = List.empty<ActiveUser>();
    let now = Time.now();

    for ((p, lastActive) in lastActiveMap.entries()) {
      if (now - lastActive < 300_000_000_000) {
        switch (profiles.get(p)) {
          case (?profile) {
            if (profile.available) {
              activeProfiles.add({ principal = p; profile });
            };
          };
          case (null) {};
        };
      };
    };

    let activeProfilesArray = activeProfiles.toArray();
    activeProfilesArray.sort(compareActiveUsers);
  };

  public shared ({ caller }) func updateAvailability(isAvailable : Bool) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update availability");
    };

    switch (profiles.get(caller)) {
      case (?profile) {
        let updatedProfile = { profile with available = isAvailable };
        profiles.add(caller, updatedProfile);
        lastActiveMap.add(caller, Time.now());
      };
      case (null) { Runtime.trap("Profile not found") };
    };
  };

  public shared ({ caller }) func deleteProfile() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete profiles");
    };

    switch (profiles.get(caller)) {
      case (?_) {
        profiles.remove(caller);
        lastActiveMap.remove(caller);
      };
      case (null) {};
    };
  };

  // Heartbeat function to update last active timestamp
  public shared ({ caller }) func heartbeat() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can send heartbeats");
    };

    switch (profiles.get(caller)) {
      case (?_) {
        lastActiveMap.add(caller, Time.now());
      };
      case (null) {
        Runtime.trap("Profile not found. Please create a profile first.");
      };
    };
  };
};
