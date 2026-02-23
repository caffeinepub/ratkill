import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Text "mo:core/Text";

actor {
  type AffiliateLink = {
    id : Nat;
    productName : Text;
    asin : Text;
    url : Text;
    category : Text;
    createdAt : Time.Time;
  };

  type ClickEvent = {
    linkId : Nat;
    timestamp : Time.Time;
    userAgent : Text;
    referrer : Text;
  };

  let nextIdList = List.empty<Nat>();
  let affiliateLinksMap = Map.empty<Nat, AffiliateLink>();
  let clickEvents = List.empty<ClickEvent>();

  public shared ({ caller }) func addAffiliateLink(productName : Text, asin : Text, url : Text, category : Text) : async AffiliateLink {
    let id = nextIdList.size();
    let link : AffiliateLink = {
      id;
      productName;
      asin;
      url;
      category;
      createdAt = Time.now();
    };
    affiliateLinksMap.add(id, link);
    nextIdList.add(0);
    link;
  };

  public query ({ caller }) func getAllLinks() : async [AffiliateLink] {
    affiliateLinksMap.values().toArray();
  };

  public shared ({ caller }) func updateAffiliateLink(id : Nat, productName : Text, asin : Text, url : Text, category : Text) : async () {
    switch (affiliateLinksMap.get(id)) {
      case (null) { () };
      case (?existing) {
        let updated : AffiliateLink = {
          id;
          productName;
          asin;
          url;
          category;
          createdAt = existing.createdAt;
        };
        affiliateLinksMap.add(id, updated);
      };
    };
  };

  public shared ({ caller }) func deleteAffiliateLink(id : Nat) : async () {
    affiliateLinksMap.remove(id);
  };

  public shared ({ caller }) func trackClick(linkId : Nat, userAgent : Text, referrer : Text) : async () {
    let event : ClickEvent = {
      linkId;
      timestamp = Time.now();
      userAgent;
      referrer;
    };
    clickEvents.add(event);
  };

  public query ({ caller }) func getTotalClicks(linkId : Nat) : async Nat {
    clickEvents.filter(func(e) { e.linkId == linkId }).size();
  };
};
