import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: [true, "Username is mandatory"],
      unique: true,
      trim: true,
      minlength: [3, "Username must have 3 characters at least."],
      maxlength: [20, "Username can't have more than 20 characters."],
    },
    email: {
      type: String,
      required: [true, "Email is mandatory."],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Email is not valid."],
    },
    password: {
      type: String, // siempre el HASH de bcrypt, nunca la contraseña en claro
      required: [true, "Password is mandatory"],
      select: false, // no se devuelve en las consultas salvo que se pida con .select("+password")
    },
    confirmed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // añade createdAt y updatedAt
    toJSON: {
      // Al convertir a JSON (res.json) quitamos la contraseña y __v
      transform: (_doc, ret) => {
        const { password, __v, ...user } = ret;
        return user;
      },
    },
  },
);

export const UserModel = model("User", userSchema);