/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "./API";
type GeneratedQuery<InputType, OutputType> = string & {
  __generatedQueryInput: InputType;
  __generatedQueryOutput: OutputType;
};

export const getAdminAuditLog = /* GraphQL */ `query GetAdminAuditLog($id: ID!) {
  getAdminAuditLog(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetAdminAuditLogQueryVariables,
  APITypes.GetAdminAuditLogQuery
>;
export const getAdminContent = /* GraphQL */ `query GetAdminContent($id: ID!) {
  getAdminContent(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetAdminContentQueryVariables,
  APITypes.GetAdminContentQuery
>;
export const getBooking = /* GraphQL */ `query GetBooking($id: ID!) {
  getBooking(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetBookingQueryVariables,
  APITypes.GetBookingQuery
>;
export const getBookingMessage = /* GraphQL */ `query GetBookingMessage($id: ID!) {
  getBookingMessage(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetBookingMessageQueryVariables,
  APITypes.GetBookingMessageQuery
>;
export const getCategory = /* GraphQL */ `query GetCategory($id: ID!) {
  getCategory(id: $id) {
    createdAt
    id
    isActive
    name
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetCategoryQueryVariables,
  APITypes.GetCategoryQuery
>;
export const getCoupon = /* GraphQL */ `query GetCoupon($id: ID!) {
  getCoupon(id: $id) {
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
` as GeneratedQuery<APITypes.GetCouponQueryVariables, APITypes.GetCouponQuery>;
export const getFavourite = /* GraphQL */ `query GetFavourite($id: ID!) {
  getFavourite(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetFavouriteQueryVariables,
  APITypes.GetFavouriteQuery
>;
export const getNearFixProvider = /* GraphQL */ `query GetNearFixProvider($id: ID!) {
  getNearFixProvider(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetNearFixProviderQueryVariables,
  APITypes.GetNearFixProviderQuery
>;
export const getNearFixUser = /* GraphQL */ `query GetNearFixUser($id: ID!) {
  getNearFixUser(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetNearFixUserQueryVariables,
  APITypes.GetNearFixUserQuery
>;
export const getNotification = /* GraphQL */ `query GetNotification($id: ID!) {
  getNotification(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetNotificationQueryVariables,
  APITypes.GetNotificationQuery
>;
export const getProviderApplication = /* GraphQL */ `query GetProviderApplication($id: ID!) {
  getProviderApplication(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetProviderApplicationQueryVariables,
  APITypes.GetProviderApplicationQuery
>;
export const getProviderService = /* GraphQL */ `query GetProviderService($id: ID!) {
  getProviderService(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetProviderServiceQueryVariables,
  APITypes.GetProviderServiceQuery
>;
export const getPublishedContent = /* GraphQL */ `query GetPublishedContent($id: ID!) {
  getPublishedContent(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetPublishedContentQueryVariables,
  APITypes.GetPublishedContentQuery
>;
export const getReviews = /* GraphQL */ `query GetReviews($id: ID!) {
  getReviews(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetReviewsQueryVariables,
  APITypes.GetReviewsQuery
>;
export const getSupport = /* GraphQL */ `query GetSupport($id: ID!) {
  getSupport(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetSupportQueryVariables,
  APITypes.GetSupportQuery
>;
export const getWarning = /* GraphQL */ `query GetWarning($id: ID!) {
  getWarning(id: $id) {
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
` as GeneratedQuery<
  APITypes.GetWarningQueryVariables,
  APITypes.GetWarningQuery
>;
export const listAdminAuditLogs = /* GraphQL */ `query ListAdminAuditLogs(
  $filter: ModelAdminAuditLogFilterInput
  $limit: Int
  $nextToken: String
) {
  listAdminAuditLogs(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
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
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListAdminAuditLogsQueryVariables,
  APITypes.ListAdminAuditLogsQuery
>;
export const listAdminContents = /* GraphQL */ `query ListAdminContents(
  $filter: ModelAdminContentFilterInput
  $limit: Int
  $nextToken: String
) {
  listAdminContents(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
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
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListAdminContentsQueryVariables,
  APITypes.ListAdminContentsQuery
>;
export const listBookingMessages = /* GraphQL */ `query ListBookingMessages(
  $filter: ModelBookingMessageFilterInput
  $limit: Int
  $nextToken: String
) {
  listBookingMessages(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      bookingId
      createdAt
      id
      message
      recipientId
      senderId
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListBookingMessagesQueryVariables,
  APITypes.ListBookingMessagesQuery
>;
export const listBookings = /* GraphQL */ `query ListBookings(
  $filter: ModelBookingFilterInput
  $limit: Int
  $nextToken: String
) {
  listBookings(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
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
      providerId
      providerServiceId
      providerUserId
      scheduledAt
      startedAt
      status
      updatedAt
      userId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListBookingsQueryVariables,
  APITypes.ListBookingsQuery
>;
export const listCategories = /* GraphQL */ `query ListCategories(
  $filter: ModelCategoryFilterInput
  $limit: Int
  $nextToken: String
) {
  listCategories(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      createdAt
      id
      isActive
      name
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListCategoriesQueryVariables,
  APITypes.ListCategoriesQuery
>;
export const listCoupons = /* GraphQL */ `query ListCoupons(
  $filter: ModelCouponFilterInput
  $limit: Int
  $nextToken: String
) {
  listCoupons(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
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
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListCouponsQueryVariables,
  APITypes.ListCouponsQuery
>;
export const listFavourites = /* GraphQL */ `query ListFavourites(
  $filter: ModelFavouriteFilterInput
  $limit: Int
  $nextToken: String
) {
  listFavourites(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      createdAt
      id
      owner
      providerService
      updatedAt
      userId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListFavouritesQueryVariables,
  APITypes.ListFavouritesQuery
>;
export const listNearFixProviders = /* GraphQL */ `query ListNearFixProviders(
  $filter: ModelNearFixProviderFilterInput
  $limit: Int
  $nextToken: String
) {
  listNearFixProviders(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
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
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListNearFixProvidersQueryVariables,
  APITypes.ListNearFixProvidersQuery
>;
export const listNearFixUsers = /* GraphQL */ `query ListNearFixUsers(
  $filter: ModelNearFixUserFilterInput
  $limit: Int
  $nextToken: String
) {
  listNearFixUsers(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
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
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListNearFixUsersQueryVariables,
  APITypes.ListNearFixUsersQuery
>;
export const listNotifications = /* GraphQL */ `query ListNotifications(
  $filter: ModelNotificationFilterInput
  $limit: Int
  $nextToken: String
) {
  listNotifications(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      createdAt
      description
      id
      isRead
      providerId
      title
      updatedAt
      userId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListNotificationsQueryVariables,
  APITypes.ListNotificationsQuery
>;
export const listProviderApplications = /* GraphQL */ `query ListProviderApplications(
  $filter: ModelProviderApplicationFilterInput
  $limit: Int
  $nextToken: String
) {
  listProviderApplications(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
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
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListProviderApplicationsQueryVariables,
  APITypes.ListProviderApplicationsQuery
>;
export const listProviderServices = /* GraphQL */ `query ListProviderServices(
  $filter: ModelProviderServiceFilterInput
  $limit: Int
  $nextToken: String
) {
  listProviderServices(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      ProductImages
      category
      createdAt
      description
      id
      isActive
      owner
      price
      pricingType
      providerId
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListProviderServicesQueryVariables,
  APITypes.ListProviderServicesQuery
>;
export const listPublishedContents = /* GraphQL */ `query ListPublishedContents(
  $filter: ModelPublishedContentFilterInput
  $limit: Int
  $nextToken: String
) {
  listPublishedContents(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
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
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListPublishedContentsQueryVariables,
  APITypes.ListPublishedContentsQuery
>;
export const listReviews = /* GraphQL */ `query ListReviews(
  $filter: ModelReviewsFilterInput
  $limit: Int
  $nextToken: String
) {
  listReviews(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      bookingId
      comment
      createdAt
      id
      rating
      revieweeId
      reviewerId
      type
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListReviewsQueryVariables,
  APITypes.ListReviewsQuery
>;
export const listSupports = /* GraphQL */ `query ListSupports(
  $filter: ModelSupportFilterInput
  $limit: Int
  $nextToken: String
) {
  listSupports(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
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
      userId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListSupportsQueryVariables,
  APITypes.ListSupportsQuery
>;
export const listWarnings = /* GraphQL */ `query ListWarnings(
  $filter: ModelWarningFilterInput
  $limit: Int
  $nextToken: String
) {
  listWarnings(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      createdAt
      id
      issuedBy
      issuedTo
      reason
      supportId
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListWarningsQueryVariables,
  APITypes.ListWarningsQuery
>;
