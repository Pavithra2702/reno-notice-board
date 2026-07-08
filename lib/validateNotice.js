const CATEGORIES = ["Exam", "Event", "General"];
const PRIORITIES = ["Normal", "Urgent"];

// Runs on the server, inside the API route. The browser form also validates
// for a good UX, but this is the source of truth — a request sent straight
// to the API (e.g. via curl/Postman) with bad data will still be rejected here.
export function validateNotice(body) {
  const errors = {};

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const noticeBody = typeof body.body === "string" ? body.body.trim() : "";

  if (!title) errors.title = "Title is required.";
  else if (title.length > 200) errors.title = "Title must be 200 characters or fewer.";

  if (!noticeBody) errors.body = "Body is required.";

  if (!CATEGORIES.includes(body.category)) {
    errors.category = `Category must be one of: ${CATEGORIES.join(", ")}.`;
  }

  if (!PRIORITIES.includes(body.priority)) {
    errors.priority = `Priority must be one of: ${PRIORITIES.join(", ")}.`;
  }

  const parsedDate = new Date(body.publishDate);
  if (!body.publishDate || Number.isNaN(parsedDate.getTime())) {
    errors.publishDate = "A valid publish date is required.";
  }

  let image = null;
  if (body.image !== undefined && body.image !== null && body.image !== "") {
    if (typeof body.image !== "string" || body.image.length > 500) {
      errors.image = "Image must be a URL under 500 characters.";
    } else {
      image = body.image.trim();
    }
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      title,
      body: noticeBody,
      category: body.category,
      priority: body.priority,
      publishDate: parsedDate,
      image,
    },
  };
}
