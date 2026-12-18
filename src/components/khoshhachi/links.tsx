import Link from "next/link";
import { brand, absoluteUrl } from "./brand";

export function ArabicEffectiveDate() {
  const [day, month, year] = brand.effectiveDateAr.split(" ");
  return (
    <span className="date-ltr" dir="rtl">
      <span>{day}</span>
      <span lang="ar">{month}</span>
      <span>{year}</span>
    </span>
  );
}

export function MailLink() {
  return (
    <a href={`mailto:${brand.email}`} dir="ltr">
      {brand.email}
    </a>
  );
}

export function CanonicalLink({ path }: { path: string }) {
  return (
    <Link href={path} dir="ltr">
      {absoluteUrl(path)}
    </Link>
  );
}

export function FactTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: readonly [string, string, string];
  rows: readonly (readonly [string, string, string])[];
}) {
  return (
    <div className="table-scroll">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => (
                <td key={`${row[0]}-${index}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
