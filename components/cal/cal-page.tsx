

/* First make sure that you have installed the package */

/* If you are using yarn */
// yarn add @calcom/embed-react

/* If you are using npm */
// npm install @calcom/embed-react
  
import { getCalApi } from "@calcom/embed-react";
import { CalendarDays } from "lucide-react";
import { useEffect } from "react";
export default function CalCom() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({"namespace":"intro-call"});
      cal("ui", {"hideEventTypeDetails":false,"layout":"month_view"});
    })();
  }, [])
  return <button data-cal-namespace="intro-call"
    data-cal-link="xnishidh/intro-call"
    className="inline-flex items-center gap-2 rounded-[10px] bg-[#d4d4d4] px-3 py-1 text-sm font-medium text-[#111111] transition-all duration-150 hover:bg-[#e4e4e7] active:scale-[0.98] light:bg-zinc-900 light:text-white light:hover:bg-zinc-800"
    
    data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
  >
    <CalendarDays className="size-4 shrink-0" aria-hidden="true" /> <span>Book an intro call</span></button>;
};
  