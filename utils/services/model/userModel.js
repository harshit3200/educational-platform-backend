import mongoose from "mongoose";

// Define the user schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  gmail: {
    type: String,
    required: true,
    lowercase: true,
    unique: true,
    validate: {
      validator: function (v) {
        return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(v); 
      },
      message: (props) => `${props.value} is not a valid Gmail address!`,
    },
  },
  password: {
    type: String,
    required: true,
    minlength: 6, 
  },
});

const User = mongoose.model("User", userSchema);
export default User;
