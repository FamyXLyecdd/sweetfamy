import NextAuth from 'next-auth';

declare module 'next-auth' {
  interface User {
    id: string;
    role: string;
    balance: number;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: string;
      balance: number;
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    role: string;
    balance: number;
  }
}
