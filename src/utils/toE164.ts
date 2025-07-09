export const toE164Japan = (phoneNumber: string) => {
  return "+81" + phoneNumber.replace(/^0/, "");
};
