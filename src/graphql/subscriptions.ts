/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "./API";
type GeneratedSubscription<InputType, OutputType> = string & {
  __generatedSubscriptionInput: InputType;
  __generatedSubscriptionOutput: OutputType;
};

export const onCreateAdminAuditLog = /* GraphQL */ `subscription OnCreateAdminAuditLog(
  $filter: ModelSubscriptionAdminAuditLogFilterInput
) {
  onCreateAdminAuditLog(filter: $filter) {
    action
    actorId
    actorName
    createdAt
    entityId
    entityName
    entityType
    id
    ipAddress
    metadata
    newValues
    oldValues
    updatedAt
    userAgent
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateAdminAuditLogSubscriptionVariables,
  APITypes.OnCreateAdminAuditLogSubscription
>;
export const onCreateAdminContent = /* GraphQL */ `subscription OnCreateAdminContent(
  $filter: ModelSubscriptionAdminContentFilterInput
) {
  onCreateAdminContent(filter: $filter) {
    bannerImage
    bodyHtml
    createdAt
    id
    placement
    scheduledAt
    status
    summary
    title
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateAdminContentSubscriptionVariables,
  APITypes.OnCreateAdminContentSubscription
>;
export const onCreateBooking = /* GraphQL */ `subscription OnCreateBooking(
  $filter: ModelSubscriptionBookingFilterInput
  $providerUserId: String
  $userId: String
) {
  onCreateBooking(
    filter: $filter
    providerUserId: $providerUserId
    userId: $userId
  ) {
    agreedPrice
    arrivedAt
    canceledBy
    canceledReason
    changeStatus
    completedAt
    coordinates
    createdAt
    description
    id
    location
    photos
    proposalNote
    proposedLocation
    proposedPrice
    proposedScheduledAt
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerId
    providerServiceId
    providerUserId
    scheduledAt
    startedAt
    status
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateBookingSubscriptionVariables,
  APITypes.OnCreateBookingSubscription
>;
export const onCreateBookingMessage = /* GraphQL */ `subscription OnCreateBookingMessage(
  $filter: ModelSubscriptionBookingMessageFilterInput
  $recipientId: String
  $senderId: String
) {
  onCreateBookingMessage(
    filter: $filter
    recipientId: $recipientId
    senderId: $senderId
  ) {
    bookingId
    createdAt
    id
    message
    recipientId
    senderId
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateBookingMessageSubscriptionVariables,
  APITypes.OnCreateBookingMessageSubscription
>;
export const onCreateCategory = /* GraphQL */ `subscription OnCreateCategory($filter: ModelSubscriptionCategoryFilterInput) {
  onCreateCategory(filter: $filter) {
    createdAt
    id
    isActive
    name
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateCategorySubscriptionVariables,
  APITypes.OnCreateCategorySubscription
>;
export const onCreateCoupon = /* GraphQL */ `subscription OnCreateCoupon($filter: ModelSubscriptionCouponFilterInput) {
  onCreateCoupon(filter: $filter) {
    code
    createdAt
    endsAt
    id
    isActive
    maxRedemptions
    percentOff
    startsAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateCouponSubscriptionVariables,
  APITypes.OnCreateCouponSubscription
>;
export const onCreateFavourite = /* GraphQL */ `subscription OnCreateFavourite(
  $filter: ModelSubscriptionFavouriteFilterInput
  $owner: String
) {
  onCreateFavourite(filter: $filter, owner: $owner) {
    createdAt
    id
    owner
    providerService
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateFavouriteSubscriptionVariables,
  APITypes.OnCreateFavouriteSubscription
>;
export const onCreateNearFixProvider = /* GraphQL */ `subscription OnCreateNearFixProvider(
  $filter: ModelSubscriptionNearFixProviderFilterInput
  $owner: String
) {
  onCreateNearFixProvider(filter: $filter, owner: $owner) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    availabilityStatus
    bio
    bookings {
      nextToken
      __typename
    }
    businessName
    createdAt
    experience
    id
    owner
    reviews {
      nextToken
      __typename
    }
    selfie
    serviceArea
    services {
      nextToken
      __typename
    }
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    verificationStatus
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateNearFixProviderSubscriptionVariables,
  APITypes.OnCreateNearFixProviderSubscription
>;
export const onCreateNearFixUser = /* GraphQL */ `subscription OnCreateNearFixUser(
  $filter: ModelSubscriptionNearFixUserFilterInput
  $owner: String
) {
  onCreateNearFixUser(filter: $filter, owner: $owner) {
    activeRole
    bookings {
      nextToken
      __typename
    }
    createdAt
    email
    favourites {
      nextToken
      __typename
    }
    id
    isPhoneVerified
    language
    location
    name
    notifications {
      nextToken
      __typename
    }
    owner
    phone
    profileImage
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerApplication {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      applicationStatus
      businessName
      createdAt
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      __typename
    }
    pushToken
    reviews {
      nextToken
      __typename
    }
    status
    supportTickets {
      nextToken
      __typename
    }
    theme
    updatedAt
    warnings {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateNearFixUserSubscriptionVariables,
  APITypes.OnCreateNearFixUserSubscription
>;
export const onCreateNotification = /* GraphQL */ `subscription OnCreateNotification(
  $filter: ModelSubscriptionNotificationFilterInput
  $userId: String
) {
  onCreateNotification(filter: $filter, userId: $userId) {
    createdAt
    description
    id
    isRead
    providerId
    title
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateNotificationSubscriptionVariables,
  APITypes.OnCreateNotificationSubscription
>;
export const onCreateProviderApplication = /* GraphQL */ `subscription OnCreateProviderApplication(
  $filter: ModelSubscriptionProviderApplicationFilterInput
  $owner: String
  $userId: String
) {
  onCreateProviderApplication(filter: $filter, owner: $owner, userId: $userId) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    applicationStatus
    businessName
    createdAt
    id
    owner
    selfie
    serviceArea
    updatedAt
    userId
    users {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateProviderApplicationSubscriptionVariables,
  APITypes.OnCreateProviderApplicationSubscription
>;
export const onCreateProviderService = /* GraphQL */ `subscription OnCreateProviderService(
  $filter: ModelSubscriptionProviderServiceFilterInput
  $owner: String
) {
  onCreateProviderService(filter: $filter, owner: $owner) {
    ProductImages
    category
    createdAt
    description
    id
    isActive
    owner
    price
    pricingType
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerId
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateProviderServiceSubscriptionVariables,
  APITypes.OnCreateProviderServiceSubscription
>;
export const onCreatePublishedContent = /* GraphQL */ `subscription OnCreatePublishedContent(
  $filter: ModelSubscriptionPublishedContentFilterInput
) {
  onCreatePublishedContent(filter: $filter) {
    bannerImage
    bodyHtml
    createdAt
    id
    placement
    publishedAt
    sourceId
    summary
    title
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreatePublishedContentSubscriptionVariables,
  APITypes.OnCreatePublishedContentSubscription
>;
export const onCreateReviews = /* GraphQL */ `subscription OnCreateReviews(
  $filter: ModelSubscriptionReviewsFilterInput
  $reviewerId: String
) {
  onCreateReviews(filter: $filter, reviewerId: $reviewerId) {
    bookingId
    comment
    createdAt
    id
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    rating
    revieweeId
    reviewerId
    type
    updatedAt
    userReview {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateReviewsSubscriptionVariables,
  APITypes.OnCreateReviewsSubscription
>;
export const onCreateSupport = /* GraphQL */ `subscription OnCreateSupport(
  $filter: ModelSubscriptionSupportFilterInput
  $owner: String
) {
  onCreateSupport(filter: $filter, owner: $owner) {
    adminResponse
    againstUserId
    attachments
    complaint
    createdAt
    id
    owner
    resolvedAt
    resolvedBy
    status
    submitterRole
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateSupportSubscriptionVariables,
  APITypes.OnCreateSupportSubscription
>;
export const onCreateWarning = /* GraphQL */ `subscription OnCreateWarning($filter: ModelSubscriptionWarningFilterInput) {
  onCreateWarning(filter: $filter) {
    createdAt
    id
    issuedBy
    issuedTo
    reason
    supportId
    updatedAt
    userWarnngs {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateWarningSubscriptionVariables,
  APITypes.OnCreateWarningSubscription
>;
export const onDeleteAdminAuditLog = /* GraphQL */ `subscription OnDeleteAdminAuditLog(
  $filter: ModelSubscriptionAdminAuditLogFilterInput
) {
  onDeleteAdminAuditLog(filter: $filter) {
    action
    actorId
    actorName
    createdAt
    entityId
    entityName
    entityType
    id
    ipAddress
    metadata
    newValues
    oldValues
    updatedAt
    userAgent
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteAdminAuditLogSubscriptionVariables,
  APITypes.OnDeleteAdminAuditLogSubscription
>;
export const onDeleteAdminContent = /* GraphQL */ `subscription OnDeleteAdminContent(
  $filter: ModelSubscriptionAdminContentFilterInput
) {
  onDeleteAdminContent(filter: $filter) {
    bannerImage
    bodyHtml
    createdAt
    id
    placement
    scheduledAt
    status
    summary
    title
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteAdminContentSubscriptionVariables,
  APITypes.OnDeleteAdminContentSubscription
>;
export const onDeleteBooking = /* GraphQL */ `subscription OnDeleteBooking(
  $filter: ModelSubscriptionBookingFilterInput
  $providerUserId: String
  $userId: String
) {
  onDeleteBooking(
    filter: $filter
    providerUserId: $providerUserId
    userId: $userId
  ) {
    agreedPrice
    arrivedAt
    canceledBy
    canceledReason
    changeStatus
    completedAt
    coordinates
    createdAt
    description
    id
    location
    photos
    proposalNote
    proposedLocation
    proposedPrice
    proposedScheduledAt
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerId
    providerServiceId
    providerUserId
    scheduledAt
    startedAt
    status
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteBookingSubscriptionVariables,
  APITypes.OnDeleteBookingSubscription
>;
export const onDeleteBookingMessage = /* GraphQL */ `subscription OnDeleteBookingMessage(
  $filter: ModelSubscriptionBookingMessageFilterInput
  $recipientId: String
  $senderId: String
) {
  onDeleteBookingMessage(
    filter: $filter
    recipientId: $recipientId
    senderId: $senderId
  ) {
    bookingId
    createdAt
    id
    message
    recipientId
    senderId
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteBookingMessageSubscriptionVariables,
  APITypes.OnDeleteBookingMessageSubscription
>;
export const onDeleteCategory = /* GraphQL */ `subscription OnDeleteCategory($filter: ModelSubscriptionCategoryFilterInput) {
  onDeleteCategory(filter: $filter) {
    createdAt
    id
    isActive
    name
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteCategorySubscriptionVariables,
  APITypes.OnDeleteCategorySubscription
>;
export const onDeleteCoupon = /* GraphQL */ `subscription OnDeleteCoupon($filter: ModelSubscriptionCouponFilterInput) {
  onDeleteCoupon(filter: $filter) {
    code
    createdAt
    endsAt
    id
    isActive
    maxRedemptions
    percentOff
    startsAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteCouponSubscriptionVariables,
  APITypes.OnDeleteCouponSubscription
>;
export const onDeleteFavourite = /* GraphQL */ `subscription OnDeleteFavourite(
  $filter: ModelSubscriptionFavouriteFilterInput
  $owner: String
) {
  onDeleteFavourite(filter: $filter, owner: $owner) {
    createdAt
    id
    owner
    providerService
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteFavouriteSubscriptionVariables,
  APITypes.OnDeleteFavouriteSubscription
>;
export const onDeleteNearFixProvider = /* GraphQL */ `subscription OnDeleteNearFixProvider(
  $filter: ModelSubscriptionNearFixProviderFilterInput
  $owner: String
) {
  onDeleteNearFixProvider(filter: $filter, owner: $owner) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    availabilityStatus
    bio
    bookings {
      nextToken
      __typename
    }
    businessName
    createdAt
    experience
    id
    owner
    reviews {
      nextToken
      __typename
    }
    selfie
    serviceArea
    services {
      nextToken
      __typename
    }
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    verificationStatus
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteNearFixProviderSubscriptionVariables,
  APITypes.OnDeleteNearFixProviderSubscription
>;
export const onDeleteNearFixUser = /* GraphQL */ `subscription OnDeleteNearFixUser(
  $filter: ModelSubscriptionNearFixUserFilterInput
  $owner: String
) {
  onDeleteNearFixUser(filter: $filter, owner: $owner) {
    activeRole
    bookings {
      nextToken
      __typename
    }
    createdAt
    email
    favourites {
      nextToken
      __typename
    }
    id
    isPhoneVerified
    language
    location
    name
    notifications {
      nextToken
      __typename
    }
    owner
    phone
    profileImage
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerApplication {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      applicationStatus
      businessName
      createdAt
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      __typename
    }
    pushToken
    reviews {
      nextToken
      __typename
    }
    status
    supportTickets {
      nextToken
      __typename
    }
    theme
    updatedAt
    warnings {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteNearFixUserSubscriptionVariables,
  APITypes.OnDeleteNearFixUserSubscription
>;
export const onDeleteNotification = /* GraphQL */ `subscription OnDeleteNotification(
  $filter: ModelSubscriptionNotificationFilterInput
  $userId: String
) {
  onDeleteNotification(filter: $filter, userId: $userId) {
    createdAt
    description
    id
    isRead
    providerId
    title
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteNotificationSubscriptionVariables,
  APITypes.OnDeleteNotificationSubscription
>;
export const onDeleteProviderApplication = /* GraphQL */ `subscription OnDeleteProviderApplication(
  $filter: ModelSubscriptionProviderApplicationFilterInput
  $owner: String
  $userId: String
) {
  onDeleteProviderApplication(filter: $filter, owner: $owner, userId: $userId) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    applicationStatus
    businessName
    createdAt
    id
    owner
    selfie
    serviceArea
    updatedAt
    userId
    users {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteProviderApplicationSubscriptionVariables,
  APITypes.OnDeleteProviderApplicationSubscription
>;
export const onDeleteProviderService = /* GraphQL */ `subscription OnDeleteProviderService(
  $filter: ModelSubscriptionProviderServiceFilterInput
  $owner: String
) {
  onDeleteProviderService(filter: $filter, owner: $owner) {
    ProductImages
    category
    createdAt
    description
    id
    isActive
    owner
    price
    pricingType
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerId
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteProviderServiceSubscriptionVariables,
  APITypes.OnDeleteProviderServiceSubscription
>;
export const onDeletePublishedContent = /* GraphQL */ `subscription OnDeletePublishedContent(
  $filter: ModelSubscriptionPublishedContentFilterInput
) {
  onDeletePublishedContent(filter: $filter) {
    bannerImage
    bodyHtml
    createdAt
    id
    placement
    publishedAt
    sourceId
    summary
    title
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeletePublishedContentSubscriptionVariables,
  APITypes.OnDeletePublishedContentSubscription
>;
export const onDeleteReviews = /* GraphQL */ `subscription OnDeleteReviews(
  $filter: ModelSubscriptionReviewsFilterInput
  $reviewerId: String
) {
  onDeleteReviews(filter: $filter, reviewerId: $reviewerId) {
    bookingId
    comment
    createdAt
    id
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    rating
    revieweeId
    reviewerId
    type
    updatedAt
    userReview {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteReviewsSubscriptionVariables,
  APITypes.OnDeleteReviewsSubscription
>;
export const onDeleteSupport = /* GraphQL */ `subscription OnDeleteSupport(
  $filter: ModelSubscriptionSupportFilterInput
  $owner: String
) {
  onDeleteSupport(filter: $filter, owner: $owner) {
    adminResponse
    againstUserId
    attachments
    complaint
    createdAt
    id
    owner
    resolvedAt
    resolvedBy
    status
    submitterRole
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteSupportSubscriptionVariables,
  APITypes.OnDeleteSupportSubscription
>;
export const onDeleteWarning = /* GraphQL */ `subscription OnDeleteWarning($filter: ModelSubscriptionWarningFilterInput) {
  onDeleteWarning(filter: $filter) {
    createdAt
    id
    issuedBy
    issuedTo
    reason
    supportId
    updatedAt
    userWarnngs {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteWarningSubscriptionVariables,
  APITypes.OnDeleteWarningSubscription
>;
export const onUpdateAdminAuditLog = /* GraphQL */ `subscription OnUpdateAdminAuditLog(
  $filter: ModelSubscriptionAdminAuditLogFilterInput
) {
  onUpdateAdminAuditLog(filter: $filter) {
    action
    actorId
    actorName
    createdAt
    entityId
    entityName
    entityType
    id
    ipAddress
    metadata
    newValues
    oldValues
    updatedAt
    userAgent
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateAdminAuditLogSubscriptionVariables,
  APITypes.OnUpdateAdminAuditLogSubscription
>;
export const onUpdateAdminContent = /* GraphQL */ `subscription OnUpdateAdminContent(
  $filter: ModelSubscriptionAdminContentFilterInput
) {
  onUpdateAdminContent(filter: $filter) {
    bannerImage
    bodyHtml
    createdAt
    id
    placement
    scheduledAt
    status
    summary
    title
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateAdminContentSubscriptionVariables,
  APITypes.OnUpdateAdminContentSubscription
>;
export const onUpdateBooking = /* GraphQL */ `subscription OnUpdateBooking(
  $filter: ModelSubscriptionBookingFilterInput
  $providerUserId: String
  $userId: String
) {
  onUpdateBooking(
    filter: $filter
    providerUserId: $providerUserId
    userId: $userId
  ) {
    agreedPrice
    arrivedAt
    canceledBy
    canceledReason
    changeStatus
    completedAt
    coordinates
    createdAt
    description
    id
    location
    photos
    proposalNote
    proposedLocation
    proposedPrice
    proposedScheduledAt
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerId
    providerServiceId
    providerUserId
    scheduledAt
    startedAt
    status
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateBookingSubscriptionVariables,
  APITypes.OnUpdateBookingSubscription
>;
export const onUpdateBookingMessage = /* GraphQL */ `subscription OnUpdateBookingMessage(
  $filter: ModelSubscriptionBookingMessageFilterInput
  $recipientId: String
  $senderId: String
) {
  onUpdateBookingMessage(
    filter: $filter
    recipientId: $recipientId
    senderId: $senderId
  ) {
    bookingId
    createdAt
    id
    message
    recipientId
    senderId
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateBookingMessageSubscriptionVariables,
  APITypes.OnUpdateBookingMessageSubscription
>;
export const onUpdateCategory = /* GraphQL */ `subscription OnUpdateCategory($filter: ModelSubscriptionCategoryFilterInput) {
  onUpdateCategory(filter: $filter) {
    createdAt
    id
    isActive
    name
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateCategorySubscriptionVariables,
  APITypes.OnUpdateCategorySubscription
>;
export const onUpdateCoupon = /* GraphQL */ `subscription OnUpdateCoupon($filter: ModelSubscriptionCouponFilterInput) {
  onUpdateCoupon(filter: $filter) {
    code
    createdAt
    endsAt
    id
    isActive
    maxRedemptions
    percentOff
    startsAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateCouponSubscriptionVariables,
  APITypes.OnUpdateCouponSubscription
>;
export const onUpdateFavourite = /* GraphQL */ `subscription OnUpdateFavourite(
  $filter: ModelSubscriptionFavouriteFilterInput
  $owner: String
) {
  onUpdateFavourite(filter: $filter, owner: $owner) {
    createdAt
    id
    owner
    providerService
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateFavouriteSubscriptionVariables,
  APITypes.OnUpdateFavouriteSubscription
>;
export const onUpdateNearFixProvider = /* GraphQL */ `subscription OnUpdateNearFixProvider(
  $filter: ModelSubscriptionNearFixProviderFilterInput
  $owner: String
) {
  onUpdateNearFixProvider(filter: $filter, owner: $owner) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    availabilityStatus
    bio
    bookings {
      nextToken
      __typename
    }
    businessName
    createdAt
    experience
    id
    owner
    reviews {
      nextToken
      __typename
    }
    selfie
    serviceArea
    services {
      nextToken
      __typename
    }
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    verificationStatus
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateNearFixProviderSubscriptionVariables,
  APITypes.OnUpdateNearFixProviderSubscription
>;
export const onUpdateNearFixUser = /* GraphQL */ `subscription OnUpdateNearFixUser(
  $filter: ModelSubscriptionNearFixUserFilterInput
  $owner: String
) {
  onUpdateNearFixUser(filter: $filter, owner: $owner) {
    activeRole
    bookings {
      nextToken
      __typename
    }
    createdAt
    email
    favourites {
      nextToken
      __typename
    }
    id
    isPhoneVerified
    language
    location
    name
    notifications {
      nextToken
      __typename
    }
    owner
    phone
    profileImage
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerApplication {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      applicationStatus
      businessName
      createdAt
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      __typename
    }
    pushToken
    reviews {
      nextToken
      __typename
    }
    status
    supportTickets {
      nextToken
      __typename
    }
    theme
    updatedAt
    warnings {
      nextToken
      __typename
    }
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateNearFixUserSubscriptionVariables,
  APITypes.OnUpdateNearFixUserSubscription
>;
export const onUpdateNotification = /* GraphQL */ `subscription OnUpdateNotification(
  $filter: ModelSubscriptionNotificationFilterInput
  $userId: String
) {
  onUpdateNotification(filter: $filter, userId: $userId) {
    createdAt
    description
    id
    isRead
    providerId
    title
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateNotificationSubscriptionVariables,
  APITypes.OnUpdateNotificationSubscription
>;
export const onUpdateProviderApplication = /* GraphQL */ `subscription OnUpdateProviderApplication(
  $filter: ModelSubscriptionProviderApplicationFilterInput
  $owner: String
  $userId: String
) {
  onUpdateProviderApplication(filter: $filter, owner: $owner, userId: $userId) {
    CNICBackSide
    CNICFrontSide
    CNICNAME
    CNICNumber
    applicationStatus
    businessName
    createdAt
    id
    owner
    selfie
    serviceArea
    updatedAt
    userId
    users {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateProviderApplicationSubscriptionVariables,
  APITypes.OnUpdateProviderApplicationSubscription
>;
export const onUpdateProviderService = /* GraphQL */ `subscription OnUpdateProviderService(
  $filter: ModelSubscriptionProviderServiceFilterInput
  $owner: String
) {
  onUpdateProviderService(filter: $filter, owner: $owner) {
    ProductImages
    category
    createdAt
    description
    id
    isActive
    owner
    price
    pricingType
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    providerId
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateProviderServiceSubscriptionVariables,
  APITypes.OnUpdateProviderServiceSubscription
>;
export const onUpdatePublishedContent = /* GraphQL */ `subscription OnUpdatePublishedContent(
  $filter: ModelSubscriptionPublishedContentFilterInput
) {
  onUpdatePublishedContent(filter: $filter) {
    bannerImage
    bodyHtml
    createdAt
    id
    placement
    publishedAt
    sourceId
    summary
    title
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdatePublishedContentSubscriptionVariables,
  APITypes.OnUpdatePublishedContentSubscription
>;
export const onUpdateReviews = /* GraphQL */ `subscription OnUpdateReviews(
  $filter: ModelSubscriptionReviewsFilterInput
  $reviewerId: String
) {
  onUpdateReviews(filter: $filter, reviewerId: $reviewerId) {
    bookingId
    comment
    createdAt
    id
    provider {
      CNICBackSide
      CNICFrontSide
      CNICNAME
      CNICNumber
      availabilityStatus
      bio
      businessName
      createdAt
      experience
      id
      owner
      selfie
      serviceArea
      updatedAt
      userId
      verificationStatus
      __typename
    }
    rating
    revieweeId
    reviewerId
    type
    updatedAt
    userReview {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateReviewsSubscriptionVariables,
  APITypes.OnUpdateReviewsSubscription
>;
export const onUpdateSupport = /* GraphQL */ `subscription OnUpdateSupport(
  $filter: ModelSubscriptionSupportFilterInput
  $owner: String
) {
  onUpdateSupport(filter: $filter, owner: $owner) {
    adminResponse
    againstUserId
    attachments
    complaint
    createdAt
    id
    owner
    resolvedAt
    resolvedBy
    status
    submitterRole
    updatedAt
    user {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    userId
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateSupportSubscriptionVariables,
  APITypes.OnUpdateSupportSubscription
>;
export const onUpdateWarning = /* GraphQL */ `subscription OnUpdateWarning($filter: ModelSubscriptionWarningFilterInput) {
  onUpdateWarning(filter: $filter) {
    createdAt
    id
    issuedBy
    issuedTo
    reason
    supportId
    updatedAt
    userWarnngs {
      activeRole
      createdAt
      email
      id
      isPhoneVerified
      language
      location
      name
      owner
      phone
      profileImage
      pushToken
      status
      theme
      updatedAt
      __typename
    }
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateWarningSubscriptionVariables,
  APITypes.OnUpdateWarningSubscription
>;
