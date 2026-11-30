import Image from "next/image";

export const AuthBackground = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <Image
        src="/images/trending/dune-part-two.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="scale-105 object-cover opacity-50 blur-xs"
      />

      <div className="absolute inset-0 bg-zinc-950/60" />
      <div className="absolute inset-0 bg-radial from-transparent via-zinc-950/40 to-zinc-950" />
    </div>
  );
};
