/*
Express middleware to reject requests that miss any of the specified body fields
 */

export default function requireFields(...fields) {
  return function (req, res, next) {
    // Return immediately if we don't expect any fields
    if (!fields) {
      return next();
    }

    // Don't do anything if body's not there at all
    if (req.body) {
      let present = true;
      for (let field of fields) {
        if (!(field in req.body)) {
          present = false;
          break;
        }
      }
      if (present) return next();
    }

    // Send 400 if we didn't find all fields
    res.status(400).send();
  }
}
