class Event {
  constructor(id, name, sportType, venue, amountPerMatch) {
    this.id = id;
    this.name = name;
    this.sportType = sportType;
    this.venue = venue;
    this.amountPerMatch = amountPerMatch;
  }
}

module.exports = Event;
