import dns from "dns";
dns.setDefaultResultOrder("ipv4first");

const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
