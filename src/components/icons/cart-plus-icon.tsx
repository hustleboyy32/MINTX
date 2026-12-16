import { CartIcon } from "@/components/icons/cart-icon";

type CartPlusIconProps = {
  className?: string;
};

export function CartPlusIcon({ className = "" }: CartPlusIconProps) {
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      <CartIcon className="h-[1.15rem] w-[1.15rem]" />
      <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-mintx-accent text-[11px] font-bold leading-none text-mintx-black">
        +
      </span>
    </span>
  );
}