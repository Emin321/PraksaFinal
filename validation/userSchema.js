const { z } = require("zod");

const userSchema = z.object({
  name: z.string().min(3, "Ime mora imati bar 3 slova")
});

module.exports = userSchema;