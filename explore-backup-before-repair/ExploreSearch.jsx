import React, { useState, useEffect, useRef } from "react";
import { Search, X, MapPin, Globe, Compass, Landmark } from "lucide-react";
import { getSearchableItems } from "../../data/exploreGeoData";
import FlagIcon from "../../components/common/FlagIcon";

export default function ExploreSearch({ onSelectResult }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const wrapperRef = useRef(null);

  const allItems = useRef(getSearchableItems());

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setOpen(false);
      return;
    }
    const q = query.toLowerCase();
    const filtered = allItems.current.filter(
      (item) => item.name.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
    ).slice(0, 10);

    setResults(filtered);
    setOpen(filtered.length > 0);
    setSelectedIndex(0);
  }, [query]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e) => {
    if (!open || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[selectedIndex]) {
        selectItem(results[selectedIndex]);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const selectItem = (item) => {
    onSelectResult(item);
    setQuery("");
    setOpen(false);
  };

  const getItemIcon = (type) => {
    switch (type) {
      case "Country": return <Globe size={15} style={{ color: "var(--sky-accent)" }} />;
      case "Region": return <Compass size={15} style={{ color: "var(--champagne-gold)" }} />;
      case "City": return <MapPin size={15} style={{ color: "var(--peach-glow)" }} />;
      default: return <Landmark size={15} style={{ color: "#FFFFFF" }} />;
    }
  };

  return (
    <div ref={wrapperRef} style={{ position: "relative", width: "min(380px, 92vw)" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "rgba(10, 26, 58, 0.9)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(250, 246, 238, 0.25)",
          borderRadius: "var(--radius-pill)",
          padding: "8px 16px",
          boxShadow: "var(--shadow-md)",
        }}
      >
        <Search size={16} style={{ color: "var(--champagne-gold)", flexShrink: 0 }} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.trim() && setOpen(true)}
          placeholder="Search world, states, cities, sights..."
          aria-label="Search destinations worldwide"
          style={{
            background: "none",
            border: "none",
            outline: "none",
            color: "var(--cream)",
            fontSize: "0.88rem",
            fontFamily: "var(--font-body)",
            width: "100%",
          }}
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            style={{ background: "none", border: "none", color: "rgba(250, 246, 238, 0.6)", cursor: "pointer", padding: 2 }}
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Suggestion Dropdown */}
      {open && results.length > 0 && (
        <ul
          role="listbox"
          style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            left: 0,
            right: 0,
            background: "rgba(10, 26, 58, 0.96)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(250, 246, 238, 0.2)",
            borderRadius: "var(--radius-card)",
            padding: "8px 0",
            margin: 0,
            listStyle: "none",
            boxShadow: "var(--shadow-lg)",
            zIndex: 60,
            maxHeight: 340,
            overflowY: "auto",
          }}
        >
          {results.map((r, i) => (
            <li
              key={`${r.type}-${r.id}`}
              role="option"
              aria-selected={i === selectedIndex}
              onClick={() => selectItem(r)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 18px",
                cursor: "pointer",
                background: i === selectedIndex ? "rgba(31, 79, 216, 0.35)" : "transparent",
                borderBottom: i < results.length - 1 ? "1px solid rgba(250, 246, 238, 0.06)" : "none",
                transition: "background 0.15s",
              }}
            >
              <span style={{ display: "inline-flex" }}>{getItemIcon(r.type)}</span>
              {/* Flag Icon */}
              <FlagIcon iso={r.iso ? r.iso.slice(0, 2) : "DEFAULT"} size={16} style={{ marginRight: 4 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: "#FFFFFF", fontWeight: 600, fontSize: "0.9rem" }}>{r.name}</span>
                  <span style={{ fontSize: "0.72rem", color: "var(--champagne-gold)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {r.type}
                  </span>
                </div>
                <div style={{ fontSize: "0.78rem", color: "rgba(250, 246, 238, 0.65)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {r.subtitle}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
