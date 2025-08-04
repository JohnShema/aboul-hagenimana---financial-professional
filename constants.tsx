import React from 'react';
import type { NavLinkInfo, Service, Testimonial, BlogPost } from './types';
import { ChartPieIcon, BanknotesIcon, ShieldCheckIcon, DocumentChartBarIcon } from './components/Icons';

export const NAV_LINKS: NavLinkInfo[] = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/testimonials', label: 'Testimonials' },
  { path: '/blog', label: 'Blog' },
  { path: '/contact', label: 'Contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'planning',
    title: 'Personal Financial Planning',
    icon: <ChartPieIcon className="h-10 w-10 text-amber-500" />,
    shortDescription: 'Crafting a roadmap to your financial goals with personalized strategies.',
    longDescription: 'Our comprehensive financial planning service provides a holistic view of your financial life. We work with you to understand your goals, from buying a home to saving for your children\'s education, and create a step-by-step plan to get you there.',
    benefits: [
      'Clear, actionable financial roadmap.',
      'Goal-oriented savings and investment strategies.',
      'Confidence in your financial decisions.',
      'Regular progress reviews and plan adjustments.',
    ],
  },
  {
    id: 'investment',
    title: 'Investment Advice',
    icon: <BanknotesIcon className="h-10 w-10 text-amber-500" />,
    shortDescription: 'Building a robust investment portfolio tailored to your risk tolerance.',
    longDescription: 'Navigating the world of investments can be complex. We simplify it for you by creating a diversified portfolio designed to grow your wealth over the long term. We consider your risk tolerance, time horizon, and financial objectives to select the right mix of assets.',
    benefits: [
      'Personalized portfolio construction.',
      'Access to diversified investment opportunities.',
      'Ongoing portfolio monitoring and rebalancing.',
      'Education on investment principles.',
    ],
  },
  {
    id: 'debt',
    title: 'Debt Management',
    icon: <ShieldCheckIcon className="h-10 w-10 text-amber-500" />,
    shortDescription: 'Developing effective strategies to reduce debt and improve cash flow.',
    longDescription: 'Debt can be a major obstacle to financial freedom. Our debt management service helps you create a structured plan to tackle your debts efficiently. We analyze your liabilities and income to find the fastest path to becoming debt-free.',
    benefits: [
      'Strategic debt repayment plan.',
      'Improved credit score over time.',
      'Reduced financial stress and anxiety.',
      'Increased cash flow for savings and investments.',
    ],
  },
  {
    id: 'tax',
    title: 'Tax Planning',
    icon: <DocumentChartBarIcon className="h-10 w-10 text-amber-500" />,
    shortDescription: 'Minimizing your tax burden through strategic, year-round planning.',
    longDescription: 'Effective tax planning is crucial for wealth preservation. We go beyond simple tax preparation to identify opportunities for tax reduction throughout the year. Our proactive approach ensures you are not paying more than you legally need to.',
    benefits: [
      'Maximized tax deductions and credits.',
      'Strategic planning for life events.',
      'Coordination with your investment strategy.',
      'Peace of mind during tax season.',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote: 'Aboul transformed my financial outlook. I finally have a clear plan for retirement and feel confident about the future. His approach is both professional and deeply personal.',
    name: 'Jane D.',
    title: 'Marketing Director',
  },
  {
    id: 2,
    quote: 'The investment advice I received was invaluable. My portfolio is now aligned with my goals, and I understand the "why" behind each decision. Highly recommended!',
    name: 'Michael B.',
    title: 'Software Engineer',
  },
  {
    id: 3,
    quote: 'Tackling my debt felt overwhelming, but Aboul provided a clear, manageable plan. I\'m now on track to be debt-free years earlier than I thought possible.',
    name: 'Sarah P.',
    title: 'Nurse Practitioner',
  },
    {
    id: 4,
    quote: 'Working with Aboul has been a game-changer. His expertise in financial planning gave me the clarity and confidence I needed to take control of my finances.',
    name: 'David L.',
    title: 'Small Business Owner',
  },
    {
    id: 5,
    quote: 'The personalized attention and tailored strategies are second to none. I feel like I have a true partner in my financial journey.',
    name: 'Emily R.',
    title: 'Graphic Designer',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'The 5 Pillars of a Strong Financial Foundation',
    excerpt: 'Building a secure financial future starts with a solid foundation. Discover the five key pillars that everyone should have in place...',
    imageUrl: 'https://picsum.photos/seed/blog1/800/500',
    publishedDate: 'October 26, 2023',
    content: `Building a secure financial future is much like constructing a sturdy house; it requires a solid foundation. Without certain key elements in place, your financial structure could be vulnerable to life's unexpected storms. This article explores the five essential pillars that form the bedrock of personal financial stability.
    
    The first pillar is a detailed budget. It's the blueprint for your financial life, tracking income and expenses to ensure you're living within your means. The second is an emergency fund, a cash reserve to cover 3-6 months of living expenses, protecting you from unexpected job loss or medical bills. The third pillar involves strategic debt management. High-interest debt can erode wealth, so creating a plan to eliminate it is crucial. Fourth is adequate insurance coverage—health, life, and disability—to shield you and your family from catastrophic financial loss. Finally, the fifth pillar is planning for retirement. Consistently investing for the long term, even small amounts, is the key to a comfortable retirement. By strengthening these five pillars, you create a resilient financial structure that can support your goals and dreams for years to come.`
  },
  {
    id: 2,
    title: 'Navigating Market Volatility: A Guide for Long-Term Investors',
    excerpt: 'Stock market ups and downs can be nerve-wracking. Learn how to stay the course and make smart decisions during volatile times...',
    imageUrl: 'https://picsum.photos/seed/blog2/800/500',
    publishedDate: 'November 5, 2023',
    content: `For long-term investors, market volatility is not a question of if, but when. The key to success is not in predicting the market's swings, but in how you react to them. A disciplined, long-term perspective is your greatest asset during turbulent times. One of the most effective strategies is to simply stay the course. Emotional decisions, such as panic selling during a downturn, often lead to locking in losses and missing the eventual recovery.
    
    Diversification is another critical tool. A well-diversified portfolio, spread across different asset classes (stocks, bonds, real estate) and geographies, can help cushion the impact of a downturn in any single area. Furthermore, market dips can be viewed as buying opportunities. Rebalancing your portfolio or adding to your positions when prices are lower, a strategy known as dollar-cost averaging, can enhance long-term returns. Remember, time in the market is more important than timing the market. By focusing on your long-term goals and adhering to a sound investment strategy, you can navigate volatility with confidence.`
  },
  {
    id: 3,
    title: 'Is a Roth IRA Right for You? A Comprehensive Breakdown',
    excerpt: 'Retirement accounts come in many flavors. We break down the pros and cons of the Roth IRA to help you decide if it fits your strategy...',
    imageUrl: 'https://picsum.photos/seed/blog3/800/500',
    publishedDate: 'November 18, 2023',
    content: `Choosing the right retirement account is a cornerstone of financial planning. The Roth IRA is a popular option, offering unique tax advantages that make it attractive to many investors. Unlike a Traditional IRA, contributions to a Roth IRA are made with after-tax dollars. This means you don't get a tax deduction now, but your qualified withdrawals in retirement are 100% tax-free. This can be a significant advantage, especially if you expect to be in a higher tax bracket in the future.
    
    Roth IRAs also offer more flexibility. You can withdraw your contributions (not earnings) at any time, for any reason, without tax or penalty. This makes it a potential source of emergency funds, though it's best reserved for retirement. However, there are income limitations for contributing to a Roth IRA, so not everyone is eligible. It's essential to weigh the pros—tax-free growth and withdrawals, flexibility—against the cons—no upfront tax deduction, income limitations. For many, especially younger investors with a long time horizon for growth, the benefits of a Roth IRA make it a powerful tool for building tax-free wealth for retirement.`
  },
];