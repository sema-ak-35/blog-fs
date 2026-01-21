import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument } from 'mongoose';
import bcrypt, { genSalt } from 'bcrypt';

export type UserDocument = HydratedDocument<User>;

@Schema({
  timestamps: true,
  versionKey: false,
  toJSON: {
    virtuals: true,
    transform: (doc, ret: Record<string, any>) => {
      delete ret?._id;
      delete ret?.password;
    },
  },
})
export class User extends Document {
  @Prop({ required: true, unique: true })
  username: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;
}

// class üzerinden schema oluşturma

const UserSchema = SchemaFactory.createForClass(User);

// Kullanıcıyı kaydetmeden önce şifre hashleme
UserSchema.pre('save', async function (next) {
  try {
    // Şifre güncellendiyse bi şey yapma devam et
    if (!this.isModified('password')) return next();

    // Şifre değiştirildiyse hashle şifreyi
    const salt = await genSalt(10);
    const hashedPassword = await bcrypt.hash(this.password, salt);

    // User documentın password alanını güncelle
    this.password = hashedPassword;
    next();
  } catch (error) {
    next(error);
  }
});

// schemayı export et
export { UserSchema };
