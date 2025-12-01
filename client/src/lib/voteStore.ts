import { useState, useEffect } from 'react';
import { useSearch } from 'wouter';

interface VotesRecord {
  [nominationId: string]: string; // maps nominationId -> employeeId
}

export function useVoteStore() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const token = params.get('token');

  const storageKey = token ? `nomination_votes_${token}` : null;

  // State: Map of nomination ID to selected employee ID
  const [votes, setVotes] = useState<VotesRecord>(() => {
    if (!storageKey) return {};
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : {};
  });

  useEffect(() => {
    if (storageKey) {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        setVotes(JSON.parse(stored));
      } else {
        setVotes({});
      }
    }
  }, [storageKey]);

  useEffect(() => {
    if (storageKey) {
      localStorage.setItem(storageKey, JSON.stringify(votes));
    }
  }, [votes, storageKey]);

  // Vote function
  const castVote = (nominationId: string, employeeId: string) => {
    if (!storageKey) return false;
    
    if (votes[nominationId]) {
      return false; // Already voted in this nomination
    }

    setVotes(prev => ({
      ...prev,
      [nominationId]: employeeId
    }));
    return true;
  };

  // Check if user has voted in a specific nomination
  const hasVotedIn = (nominationId: string) => {
    return !!votes[nominationId];
  };

  // Get the employee ID voted for in a specific nomination
  const getVotedCandidateId = (nominationId: string) => {
    return votes[nominationId] || null;
  };

  return {
    votes,
    castVote,
    hasVotedIn,
    getVotedCandidateId,
    hasToken: !!token,
    token
  };
}
