function validate(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(
      { body: req.body, params: req.params, query: req.query },
      { abortEarly: false, stripUnknown: true }
    );
    if (error) {
      const messages = error.details.map((d) => d.message);
      return res
        .status(400)
        .json({ message: "Validation failed", errors: messages });
    }
    // replace sanitized values
    req.body = value.body || req.body;
    req.params = value.params || req.params;
    req.query = value.query || req.query;
    next();
  };
}

module.exports = validate;



