import mongoose from 'mongoose'
import Content from './models/Content.js'
import User from './models/User.js'
import dotenv from 'dotenv'

dotenv.config()

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to MongoDB')

    // Clear existing content
    await Content.deleteMany({})
    
    // Add complete 100% financial literacy content
    const sampleContent = [
      {
        title: 'Budgeting Basics',
        description: 'Learn the fundamentals of personal budgeting and money management',
        body: 'Budgeting is the process of creating a plan to spend your money. The 50/30/20 rule is popular: 50% for needs (rent, food, utilities), 30% for wants (entertainment, dining out), and 20% for savings and debt repayment. Track your expenses using apps or spreadsheets. Review and adjust your budget monthly. Emergency funds should cover 3-6 months of expenses.',
        quiz: [
          { question: 'What is the 50/30/20 rule?', options: ['50% needs, 30% wants, 20% savings', '50% wants, 30% needs, 20% savings', '50% savings, 30% needs, 20% wants'], answer: 0, difficulty: 'easy' },
          { question: 'How many months of expenses should an emergency fund cover?', options: ['1-2 months', '3-6 months', '12 months', '24 months'], answer: 1, difficulty: 'medium' }
        ]
      },
      {
        title: 'Banking Fundamentals',
        description: 'Understanding bank accounts, services, and choosing the right bank',
        body: 'Banks offer various account types: Savings accounts for daily transactions with interest, Current accounts for businesses, Fixed Deposits for guaranteed returns, and Recurring Deposits for regular savings. Choose banks based on branch network, digital services, fees, and interest rates. Maintain minimum balance to avoid penalties. Use internet banking and mobile apps for convenience.',
        quiz: [
          { question: 'Which account type is best for regular salary deposits?', options: ['Current Account', 'Savings Account', 'Fixed Deposit', 'Recurring Deposit'], answer: 1, difficulty: 'easy' },
          { question: 'What happens if you don\'t maintain minimum balance?', options: ['Account closure', 'Penalty charges', 'Interest reduction', 'Nothing'], answer: 1, difficulty: 'medium' }
        ]
      },
      {
        title: 'Digital Payments & UPI',
        description: 'Master digital transactions, UPI, and online payment security',
        body: 'UPI (Unified Payments Interface) enables instant money transfers 24/7. Popular apps: Google Pay, PhonePe, Paytm, BHIM. Benefits: No transaction fees, instant transfers, QR code payments. Security tips: Never share UPI PIN, verify recipient details, use strong passwords, enable transaction alerts. Digital wallets store money for quick payments but have spending limits.',
        quiz: [
          { question: 'What does UPI stand for?', options: ['Universal Payment Interface', 'Unified Payments Interface', 'United Payment Interface'], answer: 1, difficulty: 'easy' },
          { question: 'UPI transactions are available:', options: ['Only banking hours', '24/7 including holidays', 'Weekdays only'], answer: 1, difficulty: 'medium' }
        ]
      },
      {
        title: 'Credit Cards & Credit Score',
        description: 'Learn about credit cards, responsible usage, and building credit score',
        body: 'Credit cards offer convenience and rewards but require discipline. Pay full amount by due date to avoid interest (18-48% annually). Credit score (300-900) affects loan approvals and interest rates. Improve score by: paying on time, keeping credit utilization below 30%, maintaining old accounts, checking credit report annually. Avoid cash advances and multiple card applications.',
        quiz: [
          { question: 'What is a good credit score range?', options: ['300-500', '500-650', '650-750', '750-900'], answer: 3, difficulty: 'medium' },
          { question: 'Credit card interest rates in India typically range:', options: ['5-10%', '10-15%', '18-48%', '50-60%'], answer: 2, difficulty: 'hard' }
        ]
      },
      {
        title: 'Loans & EMIs',
        description: 'Understanding different types of loans, EMI calculations, and smart borrowing',
        body: 'Loan types: Home loans (lowest interest, tax benefits), Personal loans (higher interest, no collateral), Car loans (moderate interest), Education loans (subsidized rates). EMI = Principal + Interest divided by tenure. Lower EMI = longer tenure = more total interest. Compare interest rates, processing fees, prepayment charges. Maintain good credit score for better rates.',
        quiz: [
          { question: 'Which loan typically has the lowest interest rate?', options: ['Personal Loan', 'Home Loan', 'Credit Card', 'Car Loan'], answer: 1, difficulty: 'easy' },
          { question: 'What does EMI stand for?', options: ['Easy Monthly Installment', 'Equated Monthly Installment', 'Extended Monthly Installment'], answer: 1, difficulty: 'easy' }
        ]
      },
      {
        title: 'Mutual Funds & SIP',
        description: 'Learn about mutual fund investing and Systematic Investment Plans',
        body: 'Mutual funds pool money from investors to buy stocks/bonds. Types: Equity (high risk, high returns), Debt (low risk, stable returns), Hybrid (balanced). SIP allows regular investing with rupee cost averaging. Benefits: professional management, diversification, liquidity. Choose funds based on goals, risk tolerance, expense ratio. Long-term investing (5+ years) reduces risk.',
        quiz: [
          { question: 'What is SIP?', options: ['Systematic Investment Plan', 'Simple Investment Plan', 'Secure Investment Plan'], answer: 0, difficulty: 'easy' },
          { question: 'Which mutual fund type has highest risk?', options: ['Debt Funds', 'Equity Funds', 'Hybrid Funds'], answer: 1, difficulty: 'medium' }
        ]
      },
      {
        title: 'Stock Market Basics',
        description: 'Introduction to stock market investing, shares, and market fundamentals',
        body: 'Stock market allows buying/selling company shares. BSE and NSE are major Indian exchanges. Share price depends on company performance, market sentiment, economic factors. Demat account holds shares electronically, Trading account for transactions. Research company fundamentals, avoid speculation. Diversify investments, invest surplus money only. Market volatility is normal in short term.',
        quiz: [
          { question: 'What are the two major stock exchanges in India?', options: ['BSE & NSE', 'BSE & MCX', 'NSE & MCX'], answer: 0, difficulty: 'easy' },
          { question: 'What is a Demat account used for?', options: ['Trading shares', 'Holding shares electronically', 'Banking transactions'], answer: 1, difficulty: 'medium' }
        ]
      },
      {
        title: 'Insurance Planning',
        description: 'Understanding life, health, and general insurance for financial protection',
        body: 'Insurance protects against financial losses. Life insurance: Term (pure protection, cheapest), Endowment (investment + insurance), ULIP (market-linked). Health insurance covers medical expenses - essential due to rising healthcare costs. General insurance: Motor (mandatory), Home, Travel. Buy adequate coverage, compare policies, read terms carefully. Claim settlement ratio indicates insurer reliability.',
        quiz: [
          { question: 'Which life insurance type offers pure protection at lowest cost?', options: ['Term Insurance', 'Endowment Plan', 'ULIP'], answer: 0, difficulty: 'easy' },
          { question: 'Why is health insurance important?', options: ['Tax benefits only', 'Rising healthcare costs', 'Investment returns'], answer: 1, difficulty: 'medium' }
        ]
      },
      {
        title: 'Tax Planning & Savings',
        description: 'Learn about income tax, deductions, and tax-saving investments',
        body: 'Income tax slabs determine tax liability. Section 80C allows ₹1.5 lakh deduction for EPF, PPF, ELSS, life insurance, home loan principal. Section 80D for health insurance premiums. HRA, LTA provide additional savings. Tax-saving investments: PPF (15-year lock-in, tax-free returns), ELSS (3-year lock-in, market returns), NSC, tax-saver FDs. Plan investments by December for maximum benefit.',
        quiz: [
          { question: 'Maximum deduction under Section 80C:', options: ['₹1 lakh', '₹1.5 lakh', '₹2 lakh'], answer: 1, difficulty: 'medium' },
          { question: 'Which has the shortest lock-in period among tax-saving options?', options: ['PPF (15 years)', 'ELSS (3 years)', 'NSC (5 years)'], answer: 1, difficulty: 'hard' }
        ]
      },
      {
        title: 'Retirement Planning',
        description: 'Building a retirement corpus through systematic planning and investments',
        body: 'Start retirement planning early to benefit from compounding. Calculate retirement corpus needed considering inflation (6-8% annually). EPF provides basic retirement benefit but may not be sufficient. Additional options: PPF, NPS (National Pension System), mutual funds, real estate. NPS offers tax benefits and professional fund management. Increase investments with salary hikes. Review and adjust plan regularly.',
        quiz: [
          { question: 'When should you start retirement planning?', options: ['After 40 years', 'After 50 years', 'As early as possible'], answer: 2, difficulty: 'easy' },
          { question: 'What is NPS?', options: ['National Pension System', 'New Payment System', 'National Payment Scheme'], answer: 0, difficulty: 'medium' }
        ]
      },
      {
        title: 'Financial Goals & Planning',
        description: 'Setting and achieving short-term and long-term financial objectives',
        body: 'Financial goals should be SMART: Specific, Measurable, Achievable, Relevant, Time-bound. Short-term (1-3 years): Emergency fund, vacation, gadgets. Medium-term (3-7 years): Car, home down payment. Long-term (7+ years): Retirement, children\'s education. Assign investments based on time horizon: Liquid funds for short-term, equity for long-term. Review progress quarterly and adjust as needed.',
        quiz: [
          { question: 'What does SMART goals stand for?', options: ['Simple, Measurable, Achievable, Relevant, Time-bound', 'Specific, Measurable, Achievable, Relevant, Time-bound'], answer: 1, difficulty: 'medium' },
          { question: 'Best investment for goals beyond 7 years:', options: ['Fixed Deposits', 'Equity Mutual Funds', 'Savings Account'], answer: 1, difficulty: 'hard' }
        ]
      },
      {
        title: 'Personal Finance Management',
        description: 'Comprehensive approach to managing your money and building wealth',
        body: 'Personal finance involves budgeting, saving, investing, and protecting wealth. Follow the hierarchy: Build emergency fund → Pay high-interest debt → Invest for goals → Optimize taxes. Track net worth (assets - liabilities) annually. Automate investments and bill payments. Avoid lifestyle inflation - increase savings with income growth. Educate yourself continuously about financial products and market trends.',
        quiz: [
          { question: 'What should be the first financial priority?', options: ['Investing in stocks', 'Building emergency fund', 'Buying insurance'], answer: 1, difficulty: 'easy' },
          { question: 'Net worth is calculated as:', options: ['Income - Expenses', 'Assets - Liabilities', 'Savings + Investments'], answer: 1, difficulty: 'medium' }
        ]
      },
      {
        title: 'Cryptocurrency & Digital Assets',
        description: 'Understanding Bitcoin, blockchain, and digital currency investments',
        body: 'Cryptocurrency is digital money using blockchain technology. Bitcoin, Ethereum are popular. High volatility and risk. India allows trading but not as legal tender. Invest only surplus money (1-5% of portfolio). Use regulated exchanges like WazirX, CoinDCX. Understand wallet security, private keys. Tax implications: 30% on gains, 1% TDS. Research thoroughly before investing.',
        quiz: [
          { question: 'What technology powers cryptocurrency?', options: ['Internet', 'Blockchain', 'Cloud Computing'], answer: 1, difficulty: 'easy' },
          { question: 'Crypto tax rate in India:', options: ['10%', '20%', '30%'], answer: 2, difficulty: 'hard' }
        ]
      },
      {
        title: 'Real Estate Investment',
        description: 'Property investment strategies, REITs, and real estate fundamentals',
        body: 'Real estate provides rental income and capital appreciation. Types: Residential (homes, apartments), Commercial (offices, shops), REITs (Real Estate Investment Trusts). Consider location, connectivity, developer reputation. Costs: Registration (1-8%), stamp duty, maintenance. Home loans available at 7-9% interest. REITs offer real estate exposure without large capital. Rental yield in India: 2-4% annually.',
        quiz: [
          { question: 'What are REITs?', options: ['Real Estate Investment Trusts', 'Rental Estate Investment Trusts', 'Regional Estate Investment Trusts'], answer: 0, difficulty: 'medium' },
          { question: 'Typical rental yield in India:', options: ['8-10%', '5-7%', '2-4%'], answer: 2, difficulty: 'hard' }
        ]
      },
      {
        title: 'Gold & Commodity Investment',
        description: 'Investing in gold, silver, and other commodities for portfolio diversification',
        body: 'Gold is traditional Indian investment for inflation protection. Forms: Physical gold (jewelry, coins), Gold ETFs, Gold mutual funds, Digital gold. Silver, platinum are alternatives. Commodity trading in MCX exchange. Gold allocation: 5-10% of portfolio. No regular income, only capital gains. Import duty affects prices. Consider making charges, purity (22K, 24K) for physical gold.',
        quiz: [
          { question: 'Recommended gold allocation in portfolio:', options: ['20-30%', '10-15%', '5-10%'], answer: 2, difficulty: 'medium' },
          { question: 'Which exchange trades commodities in India?', options: ['BSE', 'NSE', 'MCX'], answer: 2, difficulty: 'hard' }
        ]
      },
      {
        title: 'Fixed Income Securities',
        description: 'Government bonds, corporate bonds, and debt instruments',
        body: 'Fixed income provides regular interest with capital protection. Government securities (G-Sec) are safest. Corporate bonds offer higher yields but credit risk exists. Bond prices move inverse to interest rates. Types: Treasury bills (short-term), Government bonds (long-term), Corporate bonds, Tax-free bonds. Credit rating (AAA to D) indicates safety. Suitable for conservative investors and portfolio diversification.',
        quiz: [
          { question: 'Safest fixed income investment:', options: ['Corporate Bonds', 'Government Securities', 'Bank FDs'], answer: 1, difficulty: 'easy' },
          { question: 'Bond prices and interest rates move:', options: ['In same direction', 'In opposite direction', 'Independently'], answer: 1, difficulty: 'hard' }
        ]
      },
      {
        title: 'International Investing',
        description: 'Global diversification through foreign stocks and international funds',
        body: 'International investing provides global diversification and currency exposure. Options: International mutual funds, ETFs tracking foreign indices, direct foreign stocks (limited under LRS). Popular funds track US markets (S&P 500, NASDAQ). Benefits: Access to global companies, currency diversification. Risks: Currency fluctuation, higher costs. RBI allows $250,000 annually under Liberalized Remittance Scheme (LRS).',
        quiz: [
          { question: 'Annual limit for international investment under LRS:', options: ['$100,000', '$250,000', '$500,000'], answer: 1, difficulty: 'medium' },
          { question: 'What does LRS stand for?', options: ['Liberalized Remittance Scheme', 'Limited Remittance Scheme', 'Legal Remittance Scheme'], answer: 0, difficulty: 'hard' }
        ]
      },
      {
        title: 'Alternative Investments',
        description: 'P2P lending, startups, art, and unconventional investment options',
        body: 'Alternative investments diversify beyond traditional assets. P2P lending: Lend to individuals/businesses for 12-24% returns but default risk exists. Startup investing through Angel networks, equity crowdfunding platforms. Art, collectibles, wine investments for ultra-high net worth. Invoice discounting, lease financing. High risk, illiquid, requires expertise. Allocate small portion (5-10%) after traditional investments.',
        quiz: [
          { question: 'P2P lending typical returns:', options: ['5-8%', '12-24%', '30-40%'], answer: 1, difficulty: 'medium' },
          { question: 'Alternative investments are generally:', options: ['Highly liquid', 'Moderately liquid', 'Illiquid'], answer: 2, difficulty: 'hard' }
        ]
      },
      {
        title: 'Financial Derivatives',
        description: 'Futures, options, and derivative instruments for hedging and speculation',
        body: 'Derivatives derive value from underlying assets. Futures: Agreement to buy/sell at future date. Options: Right (not obligation) to buy (call) or sell (put). Used for hedging risk or speculation. High leverage amplifies gains and losses. Margin requirements, mark-to-market settlements. Suitable for experienced investors only. Can lose entire investment quickly. Regulatory oversight by SEBI.',
        quiz: [
          { question: 'What gives the right but not obligation to buy?', options: ['Futures', 'Call Option', 'Put Option'], answer: 1, difficulty: 'medium' },
          { question: 'Derivatives are suitable for:', options: ['All investors', 'Experienced investors only', 'New investors'], answer: 1, difficulty: 'easy' }
        ]
      },
      {
        title: 'Estate Planning & Wills',
        description: 'Wealth transfer, succession planning, and legal documentation',
        body: 'Estate planning ensures smooth wealth transfer to heirs. Will specifies asset distribution after death. Nomination in investments, insurance, bank accounts. Trust structures for large estates. Succession certificate for legal heirs. Joint ownership, power of attorney considerations. Regular updates needed for life changes. Consult legal experts for complex estates. Avoid family disputes through proper documentation.',
        quiz: [
          { question: 'What document specifies asset distribution after death?', options: ['Nomination', 'Will', 'Trust'], answer: 1, difficulty: 'easy' },
          { question: 'When should estate planning be done?', options: ['After retirement', 'When wealthy', 'Early in career'], answer: 2, difficulty: 'medium' }
        ]
      },
      {
        title: 'Financial Frauds & Security',
        description: 'Protecting yourself from scams, phishing, and financial frauds',
        body: 'Common frauds: Phishing emails, fake investment schemes, lottery scams, SIM swapping, UPI frauds. Red flags: Guaranteed high returns, urgency, upfront payments. Protect yourself: Never share OTP, PIN, passwords. Verify before investing, check SEBI registration. Use strong passwords, 2FA. Report frauds to cyber crime, RBI. Insurance may not cover fraud losses. Education is best protection.',
        quiz: [
          { question: 'What should you never share?', options: ['Account number', 'OTP/PIN', 'Name'], answer: 1, difficulty: 'easy' },
          { question: 'Red flag for investment fraud:', options: ['Guaranteed high returns', 'SEBI registration', 'Detailed documentation'], answer: 0, difficulty: 'medium' }
        ]
      },
      {
        title: 'Behavioral Finance',
        description: 'Psychology of money, biases, and emotional decision making',
        body: 'Behavioral biases affect financial decisions. Loss aversion: Fear losses more than equivalent gains. Herd mentality: Following crowd in bull/bear markets. Confirmation bias: Seeking information supporting existing beliefs. Overconfidence: Excessive trading, poor timing. Anchoring: Stuck to purchase price. Solutions: Systematic investing (SIP), diversification, long-term view, professional advice.',
        quiz: [
          { question: 'Fearing losses more than equivalent gains is:', options: ['Loss aversion', 'Overconfidence', 'Anchoring'], answer: 0, difficulty: 'medium' },
          { question: 'Best way to overcome behavioral biases:', options: ['Frequent trading', 'Systematic investing', 'Following news'], answer: 1, difficulty: 'hard' }
        ]
      },
      {
        title: 'Corporate Finance Basics',
        description: 'Understanding company financials, ratios, and business analysis',
        body: 'Financial statements: Balance sheet (assets, liabilities), P&L (income, expenses), Cash flow. Key ratios: P/E (price to earnings), ROE (return on equity), Debt-to-equity, Current ratio. Revenue growth, profit margins indicate business health. Dividend yield for income investors. Annual reports provide detailed information. Compare with industry peers. Fundamental analysis for long-term investing.',
        quiz: [
          { question: 'P/E ratio compares:', options: ['Price to Earnings', 'Profit to Equity', 'Price to Expenses'], answer: 0, difficulty: 'easy' },
          { question: 'Which shows company\'s profitability?', options: ['Balance Sheet', 'P&L Statement', 'Cash Flow'], answer: 1, difficulty: 'medium' }
        ]
      },
      {
        title: 'Fintech & Digital Banking',
        description: 'Modern financial technology, neo-banks, and digital financial services',
        body: 'Fintech revolutionizes financial services. Neo-banks: Digital-only banks with lower costs, better UX. Robo-advisors: Algorithm-based investment advice. Buy-now-pay-later (BNPL) services. Digital lending platforms. Blockchain applications beyond crypto. AI in fraud detection, credit scoring. Benefits: Convenience, lower costs, innovation. Risks: Data security, regulatory gaps. Choose regulated platforms.',
        quiz: [
          { question: 'Neo-banks are:', options: ['Traditional banks', 'Digital-only banks', 'Foreign banks'], answer: 1, difficulty: 'easy' },
          { question: 'Robo-advisors provide:', options: ['Human advice', 'Algorithm-based advice', 'No advice'], answer: 1, difficulty: 'medium' }
        ]
      },
      {
        title: 'Economic Indicators & Markets',
        description: 'Understanding GDP, inflation, interest rates, and economic cycles',
        body: 'Economic indicators affect investments. GDP growth indicates economic health. Inflation erodes purchasing power - RBI targets 4% (+/-2%). Interest rates: Higher rates favor fixed income, lower rates boost equity. Fiscal deficit, current account deficit impact currency. Business cycles: Expansion, peak, contraction, trough. Sectoral rotation based on economic phases. Global factors: Oil prices, US Fed policy, geopolitical events.',
        quiz: [
          { question: 'RBI\'s inflation target:', options: ['2%', '4%', '6%'], answer: 1, difficulty: 'medium' },
          { question: 'Higher interest rates generally favor:', options: ['Equity markets', 'Fixed income', 'Gold'], answer: 1, difficulty: 'hard' }
        ]
      },
      {
        title: 'Financial Planning for Life Events',
        description: 'Planning for marriage, children, education, and major life milestones',
        body: 'Life events need financial planning. Marriage: Joint finances, insurance updates, goal alignment. Children: Education costs (₹20-50 lakhs), child insurance, will updates. Education abroad: ₹50 lakhs-1 crore, education loans, forex. Career breaks: Emergency fund extension, health insurance continuation. Elderly parents: Healthcare costs, long-term care. Start planning early, increase investments with income growth.',
        quiz: [
          { question: 'Typical cost for child\'s higher education in India:', options: ['₹5-10 lakhs', '₹20-50 lakhs', '₹1-2 crores'], answer: 1, difficulty: 'medium' },
          { question: 'When should you plan for life events?', options: ['When they occur', 'Just before they occur', 'Well in advance'], answer: 2, difficulty: 'easy' }
        ]
      },
      {
        title: 'Sustainable & ESG Investing',
        description: 'Environmental, Social, Governance investing and sustainable finance',
        body: 'ESG investing considers Environmental (climate change), Social (labor practices), Governance (board diversity) factors. Sustainable funds screen companies based on ESG criteria. Impact investing targets measurable social/environmental benefits. Green bonds fund environmental projects. ESG factors increasingly affect company valuations. May have slightly lower returns but growing importance. Aligns investments with values.',
        quiz: [
          { question: 'What does ESG stand for?', options: ['Environmental, Social, Governance', 'Economic, Social, Governance', 'Environmental, Sustainable, Growth'], answer: 0, difficulty: 'easy' },
          { question: 'Green bonds fund:', options: ['Any projects', 'Environmental projects', 'Government projects'], answer: 1, difficulty: 'medium' }
        ]
      },
      {
        title: 'Advanced Tax Strategies',
        description: 'Tax optimization, capital gains planning, and advanced tax-saving techniques',
        body: 'Advanced tax planning beyond basic deductions. Capital gains: Short-term (taxed as income), Long-term equity (10% above ₹1 lakh), Long-term debt (20% with indexation). Tax loss harvesting: Book losses to offset gains. Asset location: Tax-efficient funds in taxable accounts. Gifting strategies for family members. HUF (Hindu Undivided Family) benefits. NRI taxation complexities. Professional tax advice for high earners.',
        quiz: [
          { question: 'Long-term equity capital gains tax rate:', options: ['0%', '10%', '20%'], answer: 1, difficulty: 'hard' },
          { question: 'Tax loss harvesting helps:', options: ['Increase returns', 'Offset gains', 'Avoid taxes completely'], answer: 1, difficulty: 'hard' }
        ]
      },
      {
        title: 'Financial Independence & FIRE',
        description: 'Achieving Financial Independence and Retire Early (FIRE) movement',
        body: 'FIRE: Financial Independence, Retire Early. Calculate FIRE number: Annual expenses × 25 (4% withdrawal rule). Types: Lean FIRE (minimal expenses), Fat FIRE (comfortable lifestyle), Coast FIRE (let investments grow). Strategies: High savings rate (50%+), aggressive investing, side income, geographic arbitrage. Challenges: Healthcare costs, inflation, market volatility. Requires discipline, planning, and often lifestyle changes.',
        quiz: [
          { question: 'FIRE number calculation:', options: ['Annual expenses × 10', 'Annual expenses × 25', 'Annual expenses × 50'], answer: 1, difficulty: 'medium' },
          { question: 'What does the 4% rule refer to?', options: ['Savings rate', 'Withdrawal rate', 'Return rate'], answer: 1, difficulty: 'hard' }
        ]
      },
      {
        title: 'Women & Finance',
        description: 'Financial planning considerations specific to women',
        body: 'Women face unique financial challenges: Gender pay gap, career breaks for family, longer life expectancy. Strategies: Start investing early, maintain separate emergency fund, continue SIPs during breaks, adequate life/health insurance. Maternity benefits, childcare costs planning. Joint vs individual accounts considerations. Financial independence importance. Specific schemes: Sukanya Samriddhi for girl child, women-focused mutual funds.',
        quiz: [
          { question: 'Sukanya Samriddhi scheme is for:', options: ['All children', 'Girl child only', 'Women only'], answer: 1, difficulty: 'easy' },
          { question: 'Women generally have _____ life expectancy:', options: ['Lower', 'Same', 'Higher'], answer: 2, difficulty: 'easy' }
        ]
      },
      {
        title: 'Senior Citizens & Retirement',
        description: 'Financial management for retirees and senior citizen benefits',
        body: 'Senior citizen benefits: Higher FD rates, tax deductions up to ₹50,000 (80TTB), senior citizen savings scheme (SCSS). Healthcare cost planning crucial. Reverse mortgage for house-rich, cash-poor seniors. Systematic withdrawal plans (SWP) for regular income. Avoid high-risk investments. Estate planning importance. Beware of financial frauds targeting seniors. Family financial discussions essential.',
        quiz: [
          { question: 'Senior citizens get higher interest on:', options: ['All investments', 'Fixed Deposits', 'Mutual Funds'], answer: 1, difficulty: 'easy' },
          { question: 'SCSS stands for:', options: ['Senior Citizen Savings Scheme', 'Senior Citizen Security Scheme', 'Senior Citizen Support Scheme'], answer: 0, difficulty: 'medium' }
        ]
      },
      {
        title: 'Business & Entrepreneurship Finance',
        description: 'Startup funding, business loans, and entrepreneurial finance',
        body: 'Startup funding stages: Bootstrapping, Angel investors, Venture Capital, IPO. Business loan types: Term loans, working capital, equipment financing. Credit score important for business loans too. Cash flow management critical. Separate business and personal finances. Business insurance needs. Tax implications of business structure (proprietorship, partnership, company). Government schemes: MUDRA, Stand-up India, startup tax benefits.',
        quiz: [
          { question: 'MUDRA loans are for:', options: ['Large businesses', 'Micro enterprises', 'Multinational companies'], answer: 1, difficulty: 'medium' },
          { question: 'First stage of startup funding is typically:', options: ['Venture Capital', 'Angel Investment', 'Bootstrapping'], answer: 2, difficulty: 'hard' }
        ]
      }
    ]

    await Content.insertMany(sampleContent)
    console.log('Sample content added successfully!')

    // Make first user admin if exists
    const firstUser = await User.findOne({})
    if (firstUser) {
      firstUser.isAdmin = true
      await firstUser.save()
      console.log('First user made admin')
    }

    process.exit(0)
  } catch (error) {
    console.error('Error seeding data:', error)
    process.exit(1)
  }
}

seedData()