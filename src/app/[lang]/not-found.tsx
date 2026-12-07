import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-xl place-items-center px-4 py-28 text-center">
      <Compass className="size-10 text-primary" />
      <h1 className="display mt-4 text-[2rem] text-foreground">الصفحة غير موجودة · Page not found</h1>
      <p className="mt-3 text-muted-foreground">الرابط الذي فتحته غير موجود. This link doesn’t exist.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/ar">الرئيسية</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/en">Home</Link>
        </Button>
      </div>
    </div>
  );
}
