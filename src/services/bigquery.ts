'use server';

import {BigQuery} from '@google-cloud/bigquery';

const bigquery = new BigQuery();

export interface PeerData {
  financialMultiples: string;
  hiringData: string;
  tractionSignals: string;
}

/**
 * Fetches peer benchmarking data from BigQuery.
 *
 * This function queries a hypothetical BigQuery table containing startup data
 * to find comparable companies based on sector and location. It then aggregates
 * key metrics to provide benchmarking data.
 *
 * NOTE: This implementation assumes a specific table schema and project setup.
 * You will need to replace 'your-project-id', 'your_dataset', and 'startup_data'
 * with your actual BigQuery project, dataset, and table names. The query itself
 * may need to be adjusted to match your data structure.
 *
 * @param sector The industry sector of the startup.
 * @param location The geographical location of the startup.
 * @returns A promise that resolves to an object containing aggregated peer data.
 */
export async function getPeerData(
  sector: string,
  location: string
): Promise<PeerData> {
  // TODO: Replace with your actual project, dataset, and table.
  const query = `
      SELECT
        -- Financials: Calculate average revenue multiple
        CONCAT("Average Revenue Multiple: ", FORMAT("%.2f", AVG(revenue_multiple)), "x") AS financialMultiples,
        -- Hiring: Calculate average employee growth rate
        CONCAT("Average Employee Growth (YoY): ", FORMAT("%.1f", AVG(employee_growth_yoy) * 100), "%") AS hiringData,
        -- Traction: Calculate average Monthly Recurring Revenue (MRR)
        CONCAT("Average MRR: $", FORMAT("%'d", CAST(AVG(mrr) AS INT64))) AS tractionSignals
      FROM
        \`your-project-id.your_dataset.startup_data\`
      WHERE
        sector = @sector
        AND location = @location
        -- Exclude companies with no data to avoid skewing averages
        AND revenue_multiple IS NOT NULL
        AND employee_growth_yoy IS NOT NULL
        AND mrr IS NOT NULL
      GROUP BY
        sector, location
      LIMIT 1;
  `;

  const options = {
    query: query,
    location: 'US', // Specify your BigQuery data location
    params: {sector, location},
  };

  try {
    const [rows] = await bigquery.query(options);

    if (rows.length > 0) {
      return rows[0] as PeerData;
    }

    // Return a default message if no data is found
    return {
      financialMultiples: 'No comparable financial data found.',
      hiringData: 'No comparable hiring data found.',
      tractionSignals: 'No comparable traction data found.',
    };
  } catch (error) {
    console.error('BigQuery query failed:', error);
    throw new Error('Failed to fetch benchmarking data from BigQuery.');
  }
}
