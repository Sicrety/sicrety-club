// Input is the already filtered active Stories of the authorized profile.
export function storyRingState(stories) {
  return !stories.length ? 'empty' : stories.some(story => !story.seen) ? 'unseen' : 'seen';
}
