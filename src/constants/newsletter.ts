// The Buttondown account that sends the newsletter, built from the RSS feed.
// Empty: the subscribe box stays hidden. Fill it in once the account exists.
export const newsletterUsername = "";

export const newsletterAction = (username: string) => `https://buttondown.com/api/emails/embed-subscribe/${username}`;
