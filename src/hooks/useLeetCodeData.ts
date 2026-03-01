import { useEffect, useState } from "react";

interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking: number;
}

interface LeetCodeData {
  stats: LeetCodeStats | null;
  loading: boolean;
  error: boolean;
}

export const useLeetCodeData = (username: string): LeetCodeData => {
  const [data, setData] = useState<LeetCodeData>({
    stats: null,
    loading: true,
    error: false,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Using LeetCode's official GraphQL API
        const response = await fetch("https://leetcode.com/graphql", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: `
              query getUserProfile($username: String!) {
                matchedUser(username: $username) {
                  submitStats {
                    acSubmissionNum {
                      difficulty
                      count
                    }
                  }
                  profile {
                    ranking
                  }
                }
              }
            `,
            variables: { username },
          }),
        });

        if (!response.ok) throw new Error("Failed to fetch from GraphQL");
        const result = await response.json();
        const stats =
          result.data?.matchedUser?.submitStats?.acSubmissionNum || [];
        const allCount =
          stats.find((s: any) => s.difficulty === "All")?.count || 0;
        const ranking = result.data?.matchedUser?.profile?.ranking || 0;

        setData({
          stats: {
            totalSolved: allCount,
            easySolved:
              stats.find((s: any) => s.difficulty === "Easy")?.count || 0,
            mediumSolved:
              stats.find((s: any) => s.difficulty === "Medium")?.count || 0,
            hardSolved:
              stats.find((s: any) => s.difficulty === "Hard")?.count || 0,
            ranking,
          },
          loading: false,
          error: false,
        });
      } catch (error) {
        console.error("LeetCode API error:", error);
        setData((prev) => ({ ...prev, loading: false, error: true }));
      }
    };

    fetchData();
  }, [username]);

  return data;
};
