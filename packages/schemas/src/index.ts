import {
  SignInSchema,
  SignUpSchema,
  type SignUpFieldValues,
  type SignInFieldValues,
} from "./lib/auth.schema";

import {
  PasswordFormSchema,
  type PasswordFormValues,
  ProfileFormSchema,
  type ProfileFormValues,
} from "./lib/profile.schema";

import {
  ChangeEmailSchema,
  type ChangeEmailValues,
  DeleteAccountSchema,
  type DeleteAccountValues,
} from "./lib/account.schema";

import {
  RevokeSessionSchema,
  type RevokeSessionValues,
} from "./lib/revoke-session.schema";

import {
  StorageConfigSchema,
  type StorageConfigValues,
} from "./lib/storage.schema";

export {
  // auth
  type SignInFieldValues,
  SignInSchema,
  type SignUpFieldValues,
  SignUpSchema,

  // profile
  PasswordFormSchema,
  type PasswordFormValues,
  ProfileFormSchema,
  type ProfileFormValues,

  // account
  ChangeEmailSchema,
  type ChangeEmailValues,
  DeleteAccountSchema,
  type DeleteAccountValues,

  // revoke session
  RevokeSessionSchema,
  type RevokeSessionValues,

  // storage
  StorageConfigSchema,
  type StorageConfigValues,
};
