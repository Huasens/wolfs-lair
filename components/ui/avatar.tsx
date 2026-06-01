import * as React from "react";
import { cn } from "@/lib/utils";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 无图片时显示的文字（如缩写） */
  fallback: string;
}

/** 圆形头像：当前用纯色 + 文字占位，后期可替换为 <img> */
const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, fallback, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl",
        "bg-gradient-to-br from-accent/30 to-accent/5 text-accent",
        "font-semibold tracking-wide ring-1 ring-white/10",
        className
      )}
      {...props}
    >
      {fallback}
    </div>
  )
);
Avatar.displayName = "Avatar";

export { Avatar };
