import CustomSelect from "../Select/CustomSelect";
const toOptions = (obj) =>
    Object.entries(obj).map(([label, value]) => ({ label, value }));

const FILTERS = {
    genre: ["All genres", toOptions({
        Action: "28", Adventure: "12", Animation: "16", Comedy: "35",
        Crime: "80", Documentary: "99", Drama: "18", Family: "10751",
        Fantasy: "14", History: "36", Horror: "27", Music: "10402",
        Mystery: "9648", Romance: "10749", "Sci-Fi": "878",
        Thriller: "53", War: "10752", Western: "37",
    })],
    rating: ["Any rating", toOptions({
        "5+": "5", "6+": "6", "7+": "7", "8+": "8",
    })],
    country: ["All countries", toOptions({
        India: "IN", USA: "US", UK: "GB", Japan: "JP",
        "South Korea": "KR", China: "CN", France: "FR", Spain: "ES",
    })],
    language: ["All languages", toOptions({
        Hindi: "hi", English: "en", Punjabi: "pa", Tamil: "ta",
        Telugu: "te", Japanese: "ja", Korean: "ko",
    })],
    decade: ["Any era", toOptions({
        "2020s": "2020", "2010s": "2010", "2000s": "2000",
        "1990s": "1990", "1980s": "1980",
    })],
};

export const EMPTY_FILTERS = {
    genre: "",
    rating: "",
    country: "",
    language: "",
    decade: "",
};

function MovieFilters({ filters, onChange, searchingByName }) {
    const update = (key, selected) => {
        // Works whether CustomSelect sends an event, an option or a value
        const value = selected?.target?.value ?? selected?.value ?? selected;
        onChange({ ...filters, [key]: value });
    };

    return (
        <div className="mt-4 flex flex-row flex-wrap items-center gap-3">
            {Object.entries(FILTERS).map(([key, [placeholder, options]]) => (
                <div key={key} className="min-w-0 flex-1 basis-36">
                    <CustomSelect
                        value={filters[key]}
                        options={[{ label: placeholder, value: "" }, ...options]}
                        disabled={searchingByName && ["country", "theme"].includes(key)}
                        onChange={(selected) => update(key, selected)}
                    />
                </div>
            ))}

            <button
                type="button"
                onClick={() => onChange(EMPTY_FILTERS)}
                className="text-sm font-semibold"
                style={{ color: "var(--accent)" }}
            >
                Clear filters
            </button>
        </div>
    );
}

export default MovieFilters;