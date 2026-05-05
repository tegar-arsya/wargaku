export const APP_CONFIG = {
  name: "WargaKu",
  city: "Surabaya",
  governmentName: "Pemerintah Kota Surabaya",
  captcha: {
    question: "4 + 5 =",
    answer: "9",
  },
  demoCredentials: {
    warga: {
      identifier: "demo@surabaya.go.id",
      password: "demo1234",
    },
    admin: {
      identifier: "admin@surabaya.go.id",
      password: "demo1234",
    },
  },
} as const;
