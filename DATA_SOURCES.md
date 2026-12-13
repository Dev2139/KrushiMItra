# Data Sources and Provenance

## Scope

The bundled datasets are maintained under `server/data/`. The source registry currently contains 14 official or educational portals. A portal being official does not, by itself, verify every fact or numerical value in a record. The current record references generally identify an organization or portal rather than a specific publication, page, or table; they must not be presented as publication-level verification.

The repository records `dateAccessed: 2026-12-13` in its source registry. This records project metadata, not an independent confirmation that every linked page was reachable or that each dataset was checked on that date.

## Registered Sources

| Source ID | Organization / portal | Scope recorded in the project | URL |
|---|---|---|---|
| `icar` | Indian Council of Agricultural Research | National crop production, IPM, and soil-health references | https://icar.gov.in/ |
| `jau` | Junagadh Agricultural University | Saurashtra crop practices | https://www.jau.in/ |
| `aau` | Anand Agricultural University | Middle Gujarat crop and extension information | https://www.aau.in/ |
| `nau` | Navsari Agricultural University | South Gujarat crops and horticulture | https://nau.in/ |
| `sdau` | Sardarkrushinagar Dantiwada Agricultural University | North Gujarat and arid-zone crop practices | https://www.sdau.edu.in/ |
| `guj_agri` | Gujarat Agriculture Department | Gujarat advisories and agriculture services | https://agri.gujarat.gov.in/ |
| `agmarknet` | AGMARKNET / Directorate of Marketing & Inspection | Market reporting portal | https://agmarknet.gov.in/ |
| `data_gov` | Open Government Data Platform India | Daily mandi prices dataset catalog | https://data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi |
| `enam` | National Agriculture Market | Electronic agricultural market portal | https://www.enam.gov.in/ |
| `shc` | Soil Health Card portal | Soil testing and nutrient guidance | https://soilhealth.dac.gov.in/ |
| `pmkisan` | PM-KISAN | Official scheme portal | https://pmkisan.gov.in/ |
| `pmfby` | PMFBY | Official crop insurance portal | https://pmfby.gov.in/ |
| `ikhedut` | Government of Gujarat i-Khedut portal | State agriculture scheme portal | https://ikhedut.gujarat.gov.in/ |
| `fao` | Food and Agriculture Organization | Supporting soil, water, and sustainability references | https://www.fao.org/ |

## Market Prices

Synthetic demonstration market-price generation has been removed. The documented import source is the data.gov.in current daily mandi prices catalog above. Offline CSV/JSON import is optional and is performed with `npm --prefix server run import:markets -- <path-to-file>`. Optional API sync requires `DATA_GOV_IN_API_KEY` and uses the resource ID configured in `server/.env.example`.

No market dataset file is bundled in this repository. An imported record retains its report date, import timestamp, source label, and catalog URL. API output identifies stored records as historical and not live. Because the local MongoDB service was stopped during this implementation, the number and provenance of any records already in a local database were not inspected.

The official catalog page was accessible during this work. It describes the dataset as daily wholesale minimum, maximum, and modal prices generated through AGMARKNET, lists CSV download and a data API, and identifies release under the National Data Sharing and Accessibility Policy (NDSAP). The linked resource page is https://www.data.gov.in/resource/current-daily-price-various-commodities-various-markets-mandi. This confirms the dataset's availability and published provenance, not any local imported rows.

## Current Limitations

- The data registry mostly cites portals, not exact source documents, publication dates, page numbers, or source-specific record URLs.
- Source references in the bundled records are not a substitute for validating each agronomic recommendation against a specific Gujarat university publication.
- Current coverage is below several requested targets. The offline validator excludes illustrative irrigation rows from available coverage and reports the verified-use counts in `TEST_REPORT.md`.
- Disease/pest, irrigation, calendar, scheme, and article records need publication-level review before being described as fully verified.
- No external market file or API response was retrieved as part of this implementation. Do not treat the absence of a bundled price file as current market data.

For agronomic, scheme, and market decisions, consult the linked official source and a local KVK or agriculture officer. The application is educational guidance, not a substitute for an individual field assessment.
