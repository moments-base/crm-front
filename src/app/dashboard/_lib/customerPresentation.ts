const CUSTOMER_AVATAR_STYLES = [
  "bg-primary text-white",
  "bg-sub text-white",
  "bg-accent text-white",
  "bg-highlight text-white",
  "bg-teal-700 text-white",
  "bg-amber-700 text-white",
];

export function getCustomerDisplayName(name: string | null | undefined) {
  return name?.trim() || "이름 없음";
}

export function getCustomerAvatarClass(name: string) {
  let hash = 0;

  for (let index = 0; index < name.length; index += 1) {
    hash = name.charCodeAt(index) + ((hash << 5) - hash);
  }

  return CUSTOMER_AVATAR_STYLES[Math.abs(hash) % CUSTOMER_AVATAR_STYLES.length];
}
