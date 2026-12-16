import AppText from "@/components/ui/AppText";


export type FieldRequirementType =
    | "required"
    | "optional";


interface FieldRequirementProps {
    type: FieldRequirementType;
    label: string;
}


export default function FieldRequirement({
    type,
    label,
}: FieldRequirementProps) {

    return (
        <AppText
            variant="caption"
            color={type === "required" ? "primary" : "muted"}
            style={{
                fontWeight: "600",
            }}
        >
            {label}
        </AppText>
    );
}