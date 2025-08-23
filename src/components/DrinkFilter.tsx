import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import DrinkList from "./DrinkList";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import useDebounce from "@/hooks/useDebounce";
import useMediaQuery from "@/hooks/useMediaQuery";

const letterFilter = new Array(26)
  .fill(1)
  .map((_, i) => String.fromCharCode(65 + i));

const DrinkFilter = () => {
  const searchParams = new URLSearchParams(window.location.search);
  const initialLetter = searchParams.get("selectedLetter") || "A";
  const initialSearch = searchParams.get("q") || "";

  const [selectedLetter, setSelectedLetter] = useState(initialLetter);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [allLetters, setAllLetters] = useState(false);

  const isMobile = useMediaQuery("(max-width: 768px)");

  useDebounce(
    () => {
      if (searchTerm.length === 0 || searchTerm.length >= 3) {
        setDebouncedSearch(searchTerm);
      } else {
        setDebouncedSearch("");
      }
    },
    500,
    [searchTerm],
  );

  useEffect(() => {
    const params = new URLSearchParams();

    if (selectedLetter) params.set("selectedLetter", selectedLetter);
    if (searchTerm) params.set("q", searchTerm);

    const queryString = params.toString();
    const newUrl = `${window.location.pathname}?${queryString}`;

    window.history.replaceState(null, "", newUrl);
  }, [selectedLetter, searchTerm]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="w-full">
          {isMobile ? (
            <Select value={selectedLetter} onValueChange={setSelectedLetter}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {letterFilter.map((l) => (
                  <SelectItem key={`select_${l}`} value={l}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <Tabs value={selectedLetter} onValueChange={setSelectedLetter}>
              <TabsList className="flex flex-wrap">
                {letterFilter.map((l) => (
                  <TabsTrigger key={`tab_${l}`} value={l}>
                    {l}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          )}
        </div>

        <div className="flex w-full flex-col items-start gap-4 md:w-auto md:flex-row md:items-center">
          <Input
            type="text"
            placeholder="Search drinks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-[250px]"
          />
          <div className="flex items-center space-x-2">
            <Checkbox
              id="all-letters"
              checked={allLetters}
              onCheckedChange={(checked) => setAllLetters(!!checked)}
            />
            <Label htmlFor="all-letters">Search all letters</Label>
          </div>
        </div>
      </div>

      <DrinkList
        letter={allLetters ? undefined : selectedLetter}
        q={debouncedSearch}
      />
    </div>
  );
};

export default DrinkFilter;
