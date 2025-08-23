import { useSearchCocktailsQuery } from "@/store/cocktailApi";
import { Skeleton } from "@/components/ui/skeleton";
import DrinkCard from "./DrinkCard";
import { useDairyCount } from "@/hooks/useDairyCount";
import { ChartContainer, type ChartConfig } from "./ui/chart";
import {
  RadialBarChart,
  PolarGrid,
  RadialBar,
  PolarRadiusAxis,
  Label,
} from "recharts";

interface DrinkListProps {
  letter?: string;
  q?: string;
}

const DrinkList = ({ letter, q }: DrinkListProps) => {
  const { data, isLoading, isError } = useSearchCocktailsQuery({
    ...(q ? { s: q, i: q } : {}),
    ...(letter ? { f: letter } : {}),
  });

  const count = useDairyCount(data?.drinks);

  const chartData = [
    { ingredients: "dairy", drinks: count, fill: "var(--color-dairy)" },
    {
      ingredients: "other",
      drinks: (data?.drinks || []).length - count,
      fill: "var(--color-other)",
    },
  ];
  const chartConfig = {
    drinks: {
      label: "Dairy cocktails",
      color: "var(--chart-1)",
    },
    dairy: {
      label: "&#128046;",
      color: "var(--chart-2)",
    },
    other: {
      label: "Other",
      color: "var(--chart-3)",
    },
  } satisfies ChartConfig;

  if (isLoading) {
    return (
      <div className="flex flex-wrap justify-evenly gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton
            key={i}
            className="w-1/3 flex-grow rounded-none bg-pink-500 pt-0 lg:w-[240px]"
          />
        ))}
      </div>
    );
  }

  if (isError || !Array.isArray(data?.drinks) || !data.drinks.length) {
    return <p className="text-red-500">No drinks found for "{letter}"</p>;
  }

  return (
    <div>
      <ChartContainer
        config={chartConfig}
        className="mx-auto aspect-square max-h-[250px]"
      >
        <RadialBarChart
          data={chartData}
          startAngle={0}
          endAngle={250}
          innerRadius={80}
          outerRadius={110}
        >
          <PolarGrid
            gridType="circle"
            radialLines={false}
            stroke="none"
            className="first:fill-muted last:fill-background"
            polarRadius={[86, 74]}
          />
          <RadialBar dataKey="drinks" background cornerRadius={10} />
          <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
            <Label
              content={({ viewBox }) => {
                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={viewBox.cx}
                        y={viewBox.cy}
                        className="fill-foreground text-4xl font-bold"
                      >
                        {chartData[1].drinks.toLocaleString()}
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy || 0) + 24}
                        className="fill-muted-foreground"
                      >
                        &#128046; Non-dairy cocktails
                      </tspan>
                    </text>
                  );
                }
              }}
            />
          </PolarRadiusAxis>
        </RadialBarChart>
      </ChartContainer>
      <div className="flex flex-wrap justify-evenly gap-4">
        {data.drinks.map((drink) =>
          letter ? (
            drink.strDrink.toLowerCase().startsWith(letter.toLowerCase()) && (
              <DrinkCard key={drink.idDrink} {...drink} />
            )
          ) : (
            <DrinkCard key={drink.idDrink} {...drink} />
          ),
        )}
      </div>
    </div>
  );
};

export default DrinkList;
