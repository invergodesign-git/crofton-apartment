"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CounterAnimationProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export default function CounterAnimation({
  end,
  duration = 2.5,
  suffix = "",
  prefix = "",
  className = "",
}: CounterAnimationProps) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!counterRef.current) return;

    const animate = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

      gsap.from(
        { value: 0 },
        {
          value: end,
          duration,
          ease: "power2.out",
          onUpdate: function () {
            const val = Math.floor(this.targets()[0].value);
            if (counterRef.current) {
              counterRef.current.textContent = `${prefix}${val}${suffix}`;
            }
          },
        }
      );
    };

    const trigger = ScrollTrigger.create({
      trigger: counterRef.current,
      start: "top 85%",
      onEnter: animate,
      onRefresh: (self) => {
        if (self.progress > 0) animate();
      },
    });

    return () => trigger.kill();
  }, [end, duration, suffix, prefix]);

  return (
    <span ref={counterRef} className={className}>
      {prefix}0{suffix}
    </span>
  );
}
