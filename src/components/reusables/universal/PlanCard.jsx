import { dmsansfont } from "@/components/font/dmsans";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import EachPlans from "./EachPlans";

function PlanCard({ features = [], ...planProps }) {
    return (
        <EachPlans {...planProps}>
            {features?.map((item, index) => (
                <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                        <div className="min-h-px w-full bg-gray-200"></div>
                    ) : (
                        <li className="flex items-center justify-start gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <div
                                className={cn(item.bg, "text-sm", dmsansfont)}
                                dangerouslySetInnerHTML={{
                                    __html: item.feature,
                                }}
                            ></div>
                        </li>
                    )}
                </ul>
            ))}
        </EachPlans>
    );
}

export default PlanCard;
