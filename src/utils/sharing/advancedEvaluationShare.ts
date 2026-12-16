export interface ShareSummaryMetric {
    label: string;
    value: string;
}

export interface AdvancedEvaluationShareLabels {
    title: string;
    overallScore: string;
    unavailable: string;
    mainPriority: string;
    areaBreakdown: string;
    financial: string;
    career: string;
    satisfaction: string;
    financialDetails: string;
    footer: string;
}

export interface AdvancedEvaluationShareInput {
    overallScore: number | null;
    verdictLabel: string | null;
    mainPriority: string;

    areaScores: {
        financial: number | null;
        career: number | null;
        satisfaction: number | null;
    };

    financialDetails?: ShareSummaryMetric[];

    labels: AdvancedEvaluationShareLabels;
}


function formatScore(
    score: number | null,
    unavailableLabel: string
): string {
    return score === null
        ? unavailableLabel
        : `${Math.round(score)} / 100`;
}


export function createAdvancedEvaluationShareSummary(
    input: AdvancedEvaluationShareInput
): string {

    const { labels } = input;

    const lines: string[] = [
        labels.title,
        "",
        `${labels.overallScore}: ${formatScore(
            input.overallScore,
            labels.unavailable
        )}`,
    ];

    if (input.verdictLabel) {
        lines.push(input.verdictLabel);
    }

    lines.push(
        `${labels.mainPriority}: ${input.mainPriority}`,
        "",
        labels.areaBreakdown,
        `${labels.financial}: ${formatScore(
            input.areaScores.financial,
            labels.unavailable
        )}`,
        `${labels.career}: ${formatScore(
            input.areaScores.career,
            labels.unavailable
        )}`,
        `${labels.satisfaction}: ${formatScore(
            input.areaScores.satisfaction,
            labels.unavailable
        )}`
    );

    if (
        input.financialDetails &&
        input.financialDetails.length > 0
    ) {
        lines.push(
            "",
            labels.financialDetails
        );

        input.financialDetails.forEach((item) => {
            lines.push(`${item.label}: ${item.value}`);
        });
    }

    lines.push(
        "",
        labels.footer
    );

    return lines.join("\n");
}