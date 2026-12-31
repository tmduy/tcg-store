"use client";

import { useState } from "react";

type Props = {
  categories: string[];
  current?: string;
};

export function CategorySelect({ categories, current }: Props) {
  const [mode, setMode] = useState(current && !categories.includes(current) ? "__new__" : "existing");
  const [custom, setCustom] = useState(current && !categories.includes(current) ? current : "");
  const [selected, setSelected] = useState(current || categories[0] || "");
  const options = current && !categories.includes(current) ? [...categories, current] : categories;

  return (
    <div className="category-select">
      <select
        required
        value={mode === "__new__" ? "__new__" : selected}
        onChange={(event) => {
          if (event.target.value === "__new__") {
            setMode("__new__");
            setCustom("");
          } else {
            setMode("existing");
            setSelected(event.target.value);
          }
        }}
      >
        {options.map((category) => <option key={category} value={category}>{category}</option>)}
        <option value="__new__">+ Thêm danh mục mới...</option>
      </select>
      {mode === "__new__" && (
        <input
          required
          name="category"
          value={custom}
          onChange={(event) => setCustom(event.target.value)}
          placeholder="Tên danh mục mới"
          maxLength={80}
        />
      )}
      {mode !== "__new__" && <input type="hidden" name="category" value={selected}/>}
    </div>
  );
}
