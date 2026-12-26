export const readingMessages = {
  SUCCESS: {
    CREATED: "Reading added successfully",
    UPDATED: "Reading updated successfully",
    DELETED: "Reading deleted successfully",
    FETCHED: "Reading details fetched successfully",
    FETCHED_ALL: "Readings fetched successfully",
    DAILY_REPORT_FETCHED: "Daily report fetched successfully",
    MONTHLY_REPORT_FETCHED: "Monthly report fetched successfully",
  },

  ERROR: {
    NOT_FOUND: "Reading not found",
    ALREADY_EXISTS: "A reading already exists for this date and time slot",
    NO_UPDATE_FIELDS: "Please provide at least one field to update",
    DATE_REQUIRED: "Date is required",
    INVALID_DATE: "Please enter a valid date",
    FUTURE_DATE: "Reading date cannot be in the future",
    TIME_SLOT_REQUIRED: "Time slot is required",
    INVALID_TIME_SLOT: "Please select a valid time slot",

    VALUE_REQUIRED: "Reading value is required",
    INVALID_VALUE: "Reading value must be a whole number",
    VALUE_TOO_LOW: "Reading value must be at least 40 mg/dL",
    VALUE_TOO_HIGH: "Reading value must not exceed 600 mg/dL",

    DAILY_LIMIT_REACHED: "You can add a maximum of 4 readings per day",
    DUPLICATE_SLOT: "A reading already exists for this date and time slot",

    UNAUTHORIZED: "You are not authorized to access this reading",
  },
};
