import React, { ReactNode } from "react";

type AuthCardProps = {
  title: string;
  children: ReactNode;
};

export const AuthCard: React.FC<AuthCardProps> = ({ title, children }) => {
  return (
    <section className="w-full max-w-sm rounded-2xl border border-white/10 bg-zinc-900/90 p-6 shadow-2xl shadow-black/50 backdrop-blur-md">
      <h1 className="mb-6 text-2xl font-bold text-white">{title}</h1>
      {children}
    </section>
  );
};
