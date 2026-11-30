# Database ERD

```mermaid
erDiagram
  User {
    String id PK
    String email
    String name
    String passwordHash
    Boolean active
    DateTime createdAt
  }
  User ||--o{ Session : "user"
  Session {
    String id PK
    String userId FK
    DateTime expiresAt
  }
  RateLimit {
    String id PK
    Int count
    DateTime expiresAt
  }
  Hotel {
    String id PK
    String name
    String address
    String phone
    String logo
    String primaryColor
    String currency
    String timezone
    Boolean allowDebt
    Boolean cleaningRequired
    Int invoiceSequence
    DateTime createdAt
  }
  Hotel ||--o{ HotelMembership : "hotel"
  User ||--o{ HotelMembership : "user"
  HotelMembership {
    String id PK
    String hotelId FK
    String userId FK
    String role
    String permissions
    Boolean active
  }
  Hotel ||--o{ Floor : "hotel"
  Floor {
    String id PK
    String hotelId FK
    String name
    Int sortOrder
    Boolean active
  }
  Hotel ||--o{ RoomCategory : "hotel"
  RoomCategory {
    String id PK
    String hotelId FK
    String name
    Boolean active
  }
  Floor ||--o{ Room : "floor"
  RoomCategory ||--o{ Room : "category"
  Room {
    String id PK
    String hotelId FK
    String floorId FK
    String categoryId FK
    String name
    Int capacity
    String notes
    Boolean active
    String operationalStatus
    Json customPrices
  }
  Hotel ||--o{ Facility : "hotel"
  Facility {
    String id PK
    String hotelId FK
    String name
  }
  Room ||--o{ RoomFacility : "room"
  Facility ||--o{ RoomFacility : "facility"
  RoomFacility {
    String hotelId FK
    String roomId PK,FK
    String facilityId PK,FK
  }
  Hotel ||--o{ PricingPlan : "hotel"
  PricingPlan {
    String id PK
    String hotelId FK
    String name
    Boolean hourlyEnabled
    Boolean dailyEnabled
    Boolean overnightEnabled
    Int firstHour
    Int subsequentHour
    Int daily
    Int overnight
    Boolean active
    Int version
  }
  RoomCategory ||--o{ RoomCategoryPricingPlan : "category"
  PricingPlan ||--o{ RoomCategoryPricingPlan : "plan"
  RoomCategoryPricingPlan {
    String hotelId FK
    String categoryId PK,FK
    String planId PK,FK
  }
  Hotel ||--o{ RentalPolicy : "hotel"
  RentalPolicy {
    String id PK
    String hotelId FK
    Int version
    Int hourlyGrace
    Int overtimeGrace
    Int overtimePrice
    Int overnightCheckoutHour
    Int conversionAfterHours
    String conversionRentalType
    String conversionPlanId
  }
  Hotel ||--o{ Customer : "hotel"
  Customer {
    String id PK
    String hotelId FK
    String name
    DateTime deletedAt
    String identityEncrypted
    String identityHash
    String phoneEncrypted
    String phoneHash
    String birthDate
    String notes
    DateTime createdAt
    DateTime lastVisit
  }
  Room ||--o{ Stay : "room"
  Stay {
    String id PK
    String hotelId FK
    String roomId FK
    String rentalType
    String status
    DateTime checkIn
    DateTime checkOut
    DateTime deadline
    DateTime plannedCheckout
    String createdBy
  }
  Stay ||--o{ StayGuest : "stay"
  Customer ||--o{ StayGuest : "customer"
  StayGuest {
    String hotelId FK
    String stayId PK,FK
    String customerId PK,FK
    Boolean primary
  }
  Stay ||--o| StayPriceSnapshot : "stay"
  StayPriceSnapshot {
    String id PK
    String hotelId FK
    String stayId FK
    Json data
  }
  Stay ||--o| Invoice : "stay"
  Invoice {
    String id PK
    String hotelId FK
    String stayId FK
    String number
    Int total
    Int discount
    String issuedBy
    Json hotelSnapshot
    Json detail
    DateTime createdAt
  }
  Invoice ||--o{ InvoiceItem : "invoice"
  InvoiceItem {
    String id PK
    String hotelId FK
    String invoiceId FK
    String description
    Int amount
  }
  Invoice ||--o{ Payment : "invoice"
  Payment {
    String id PK
    String hotelId FK
    String invoiceId FK
    Int amount
    String method
    String recordedBy
    DateTime createdAt
  }
  AuditLog {
    String id PK
    String hotelId
    String userId
    String action
    String entityId
    DateTime createdAt
  }
  Idempotency {
    String id PK
    String hotelId
    String key
    String operation
    String requestHash
    Json response
  }
  Room ||--o{ RoomAvailability : "room"
  RoomAvailability {
    String id PK
    String hotelId FK
    String roomId FK
    DateTime startedAt
    DateTime endedAt
  }
  Stay ||--o{ RoomMove : "physical history"
  Room ||--o{ RoomMove : "fromRoom / toRoom"
  RoomMove {
    String id PK
    String hotelId FK
    String stayId FK
    String fromRoomId FK
    String toRoomId FK
    DateTime startsAt
    String movedBy
  }
  Stay ||--o{ StayCharge : "stay"
  StayCharge {
    String id PK
    String hotelId FK
    String stayId FK
    String description
    Int amount
    String createdBy
    DateTime createdAt
    DateTime voidedAt
  }
  Stay ||--o{ StayPricingChange : "stay"
  StayPricingChange {
    String id PK
    String hotelId FK
    String stayId FK
    DateTime startsAt
    Json snapshot
    String changedBy
  }
```

Composite foreign keys include hotelId for tenant relationships. StayPricingChange records immutable change events. Customer.deletedAt hides archived profiles with historical stays.
