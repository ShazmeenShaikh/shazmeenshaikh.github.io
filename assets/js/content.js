// Addresses that change when the site goes live.
// url: the public web address, for example 'https://www.example.com'. Quiz sharing adds the link once this is filled in.
// waitlist: where the book waitlist buttons go. Swap the email link for a sign-up page when there is one, and update the note.
window.SITE={url:'https://shazmeenshaikh.github.io/',waitlist:'mailto:shazmeenjs@gmail.com?subject='+encodeURIComponent('Book waitlist')+'&body='+encodeURIComponent('Hi Shazmeen, please add me to the waitlist for Built Without a Blueprint.'),waitlistNote:'This opens an email to shazmeenjs@gmail.com. Press send and you’re on the list.'};
// Blog posts. A string is a paragraph, {h} a heading, {l} a list. src = sources, next = where to go after.
window.POSTS=[
{id:'projects-slip',cat:'Consulting',img:'tower',t:'Why good projects still slip',x:'Twenty minutes before you start can save you months.',b:[
"Plenty of late projects had a good plan. It was just written on a hopeful day.",
{h:'Imagine it has already failed'},"Psychologist Gary Klein suggests a premortem. Before the work starts, picture yourselves six months from now, with the project in pieces. Then everyone writes down why.",
"It sounds gloomy, and it works because it gives people permission to say what they're worried about. Klein points to a 1989 study in which imagining that an event had already happened made people 30% better at naming the reasons for it.",
{h:'How to run one in 20 minutes'},{l:["Say it plainly: it's June, and this went badly.",'Give everyone five quiet minutes to write down reasons.','Go round the room, one reason each, most senior person last.','Pick the top three. Give each one an owner and an if-then.']},
"Listen for the quiet answers: a decision nobody owns, data that arrives late, a team nobody asked."],
src:[['Klein, 2007, Performing a Project Premortem, Harvard Business Review','https://hbr.org/2007/09/performing-a-project-premortem']],next:['Read next: top-down planning','#read-plan-well']},
{id:'good-china',cat:'Life',img:'cup',t:'Use the good china',x:'Why we keep our best things for a guest who never arrives.',b:[
"Many homes have a cupboard like this. The good plates live there, waiting for guests. Dresses hang nearby with the tags still on, waiting for a better version of us.",
"I've done it too. I would buy a dress and leave it for months, for some future self who would know what to do with it.",
{h:'Why we do it'},"Researchers Jacqueline Rifkin and Jonah Berger ran six experiments on this. Skip using something once, and it starts to feel a little special. Now an ordinary day doesn't seem good enough for it, so you skip it again. They call it a specialness spiral.",
"Holidays can work the same way. You can visit every spot on the list and come home without having had a rest.",
{h:'What helps'},"Choose the occasion in advance. Rifkin suggests committing to use the thing on a specific day, which ends the waiting.",
{l:["Pick one thing you've been keeping.","Name the day, this week.","Use it, and enjoy it."]},
"The person you're saving it for will be made out of days like today."],
src:[['Rifkin and Berger, 2021, Journal of the Association for Consumer Research','https://doi.org/10.1086/714363']],next:['Take the test: present you or future you?','#future-you']},
{id:'one-number',cat:'Data',img:'grid',t:'One number, five meanings',x:'Before you build the dashboard, agree what the number means.',b:[
"Ask five teams for last quarter's revenue and you may get five answers. Each one can be right, because each team is counting something slightly different.",
{h:'Why it matters'},"In a study reported in Harvard Business Review, 75 executives each checked the last 100 pieces of work their department had recorded. Only about 3% of those sets met a basic standard, and nearly half of the new records had a serious error.",
"A beautiful dashboard on top of that only helps people disagree faster.",
{h:'Fix the definition first'},{l:['Write the measure in one sentence a new joiner would understand.',"Say what's counted, what isn't, and from which date.",'Name one owner who can settle arguments.','Put the definition next to the number, everywhere it appears.']},
{h:'Try this'},"Take the number your team argues about most. Ask three people to define it separately, then compare notes."],
src:[["Nagle, Redman and Sammon, 2017, Only 3% of Companies' Data Meets Basic Quality Standards, Harvard Business Review",'https://hbr.org/2017/09/only-3-of-companies-data-meets-basic-quality-standards']],next:['Read next: turning numbers into decisions','#read-numbers-decisions']},
{id:'first-to-invest',cat:'Money',img:'invest',t:"Building wealth when you're the first to try",x:'Saving, gold, credit cards and investing: what each one is good for.',b:[
"When nobody around you invests, it can look like a room you need an invitation to. The advice you hear most is the advice that feels safe: save, buy gold, stay away from credit cards.",
"Each of those has a good reason behind it. Each one also leaves something out.",
{h:'Saving is the first step'},"Savings protect you from surprises. But prices rise, so cash that sits for decades can end up buying less. Investing gives money a chance to grow faster than prices, with ups and downs along the way.",
{h:'A credit card is a tool'},"Used with care, it builds a track record. The US Consumer Financial Protection Bureau says to pay on time every time and stay well under your limit. It also says you don't need to carry a balance to get a good score.",
{h:'Gold is one ingredient'},"It can be part of a mix. Relying on any single thing means one bad stretch can hurt a lot.",
{h:'A calm order to do things in'},{l:['Keep a cushion for emergencies.','Pay off high-interest debt.','Invest a set amount every month, automatically.','Spread it out, for example with a broad, low-cost index fund.']},
"This is general education. Your situation may call for something different."],
src:[['Consumer Financial Protection Bureau, how to keep a good credit score','https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-and-keep-a-good-credit-score-en-318/']],next:['Find your monthly number','#tools']},
{id:'understand-people',cat:'Consulting',img:'people',t:'How I understand people',x:'Sixty percent listening, and one more question than feels necessary.',b:[
"My favourite part of any project is the first conversation. That's where you learn what someone wants, and what they're worried about.",
{h:'Ask, rather than guess'},"Psychologists Tal Eyal, Mary Steffel and Nicholas Epley tested whether imagining yourself in someone's shoes helps you read them. It didn't make people more accurate. Asking them did.",
{h:'How I do it'},{l:['I spend about 60% of the conversation listening.','I ask what a win looks like for them.','I repeat back what I heard, and let them correct it.','I look for the version where everyone wins.']},
{h:'Try this'},"In your next meeting, ask one more question before you give your answer."],
src:[['Eyal, Steffel and Epley, 2018, Journal of Personality and Social Psychology','https://pubmed.ncbi.nlm.nih.gov/29620401/']],next:['Talk to me for fifteen minutes','#connect']},
{id:'change-sticks',cat:'Consulting',img:'invest',t:'Change sticks when people help build it',x:'What flat-pack furniture can teach you about new systems.',b:[
"A new system can be excellent and still gather dust. Often, the people who have to use it only met it on launch day.",
{h:'The IKEA effect'},"Researchers Michael Norton, Daniel Mochon and Dan Ariely had people assemble boxes, fold origami and build Lego sets. People put a higher value on things they had made themselves than on the same things made by someone else. It only held when they managed to finish the job.",
"I think the same is true of a new process at work.",
{h:'How to use it'},{l:["Bring people in while there's still something to decide.",'Give them a small piece to own, and make sure they can finish it.','Show them what changed because of what they said.','Train on their real work.']},
{h:'Try this'},"Before your next launch, list who helped shape it. If the people who'll use it aren't there, you still have time."],
src:[['Norton, Mochon and Ariely, 2012, The IKEA Effect, Journal of Consumer Psychology','https://dash.harvard.edu/handle/1/12136084']],next:['Read next: leading across teams','#read-lead-teams']},
{id:'draw-the-line',cat:'Freedom',img:'race',t:'Where do you draw the line?',x:'Four questions for stepping out of the rat race.',b:[
"The rat race has no finish line. You step out of it by deciding what enough looks like, and then trusting your own answer.",
"I come back to four questions.",{l:['What do I value, even when nobody is looking?','What comes first this season?','What would be enough?','What can I leave undone?']},
{h:'The last one matters most'},"You don't need to do everything. In research across the US, Canada, Denmark and the Netherlands, people who spent money to save themselves time were more satisfied with their lives.",
"Buying back an hour is a good use of money. So is saying no, which is free.",
{h:'Try this'},"Write down one thing you'll stop doing this month. Tell someone, so it sticks."],
src:[['Whillans and colleagues, 2017, PNAS','https://pmc.ncbi.nlm.nih.gov/articles/PMC5559044/']],next:['See the guide: Beyond the Rat Race','#learn']},
{id:'fix-then-automate',cat:'Data',img:'think',t:'Fix the process before you automate it',x:'Automation speeds up whatever you give it, including the mess.',b:[
"Automation makes a process faster. If the process is muddled, you get the muddle faster too.",
{h:'The irony of automation'},"In 1983 the psychologist Lisanne Bainbridge described a problem that still feels current. Automate the easy parts of a job, and people are left with whatever couldn't be automated, often with little thought given to supporting them.",
{h:'A better order'},{l:['Map how the work really happens, workarounds included.','Remove the steps nobody needs.','Agree the rules for the exceptions.',"Then automate, and train the people who'll handle what's left."]},
{h:'Try this'},"Ask the person who does the job which step they would delete. Start there."],
src:[['Bainbridge, 1983, Ironies of Automation, Automatica','https://doi.org/10.1016/0005-1098(83)90046-8']],next:['Read next: making change stick','#read-change-sticks']},
{id:'neurodivergent-brain',cat:'Mind',img:'morning',t:'Making room for a neurodivergent brain',x:'Planning ahead, and knowing when something is enough.',b:[
"My brain is neurodivergent, and it has often made me feel like I'm standing just outside the box everyone else fits into. These days I spend less energy on the box and more on what works for me.",
"Two things help most: planning before the day starts, and knowing when something is enough.",
{h:'Plan while it\'s quiet'},{l:['Tonight, choose three things for tomorrow.','Give each one a start time on your calendar.','Write down what done looks like.']},
{h:'What the research says'},"Unfinished tasks have a way of following you around. In a series of studies, they caused intrusive thoughts and got in the way of other work. When people made a specific plan for the unfinished thing, that interference went away.",
{h:'Know when it\'s enough'},"It's easy to polish one slide for three hours. Decide the stopping point before you start, while you can still see it clearly.",
"If focus or planning is getting in the way of your life, a doctor or psychologist can help."],
src:[['Masicampo and Baumeister, 2011, Journal of Personality and Social Psychology','https://pubmed.ncbi.nlm.nih.gov/21688924/']],next:['Read next: a mental declutter','#read-forty-tabs']},
{id:'think-structures',cat:'Consulting',img:'think',t:'How I think in structures',x:'Two slides instead of ten, and how to get there.',b:[
"A messy problem is often several smaller ones wearing the same coat. My job is to take the coat off.",
{h:'How I do it'},{l:['Write the question in one sentence.','Split it into three or four parts that don\'t overlap.','Find the part that changes the answer most, and start there.','Cut. If two slides can say it, I don\'t send ten.']},
{h:'Why cutting is hard'},"In experiments published in Nature, people who were asked to improve something tended to add to it and overlook what they could take away. With a reminder that removing was allowed, more of them found the simpler answer.",
{h:'Try this'},"Take something you're working on and remove one part. See if anyone misses it."],
src:[['Adams and colleagues, 2021, Nature','https://doi.org/10.1038/s41586-021-03380-y']],next:['See the guide: Think in Structures','#learn']},
{id:'own-rules',cat:'Life',img:'golden',t:'Every place has its own rules',x:'What living in three countries taught me about not taking things personally.',b:[
"I've lived in three very different countries, and each one popped a bubble for me. What's normal in one place can sound strange in the next, and both places are sure they're right.",
"So I began to ask which rules were mine, and to build an anchor on the inside.",
{h:'We\'re smaller than we think, in a good way'},"Psychologists asked people to walk into a room wearing a T-shirt with an embarrassing picture on it. The wearers thought many more people would notice than really did. It's called the spotlight effect.",
"Most people are busy with their own T-shirt.",
{h:'Building the anchor'},{l:['Ask whose rule this is.','Keep the ones that match your values.','When something stings, ask what else could explain it.']}],
src:[['Gilovich, Medvec and Savitsky, 2000, Journal of Personality and Social Psychology','https://pubmed.ncbi.nlm.nih.gov/10707330/']],next:['See where I\'ve been so far','#about']},
{id:'numbers-decisions',cat:'Data',img:'tower',t:'How to turn numbers into decisions',x:'Start with the choice, then go looking for the data.',b:[
"Data earns its place when somebody does something differently because of it.",
{h:'How to do it'},{l:['Start with the decision. What would we do if the number is high? And if it\'s low?','Gather only what helps us choose.','Say it in people: 3 in 10 customers, rather than 30%.','End with one recommendation and the reason for it.']},
{h:'Why people beat percentages'},"Research with medical students found they reasoned more accurately with plain counts, such as 10 in every 1,000, than with probabilities.",
{h:'Try this'},"Before you open the next spreadsheet, write down the decision it's for."],
src:[['Hoffrage and colleagues, 2015, Frontiers in Psychology','https://pmc.ncbi.nlm.nih.gov/articles/PMC4604268/']],next:['Try it on your own money','#tools']},
{id:'plan-well',cat:'Consulting',img:'peak',t:'Top-down planning',x:'Start with the answer, work back, and give every risk an if-then.',b:[
"A plan is a kindness to the person who has to do the work, even when that person is you.","Consultants call it working top-down. You begin with the outcome, break it into milestones, and only then into tasks. It keeps everyone looking at the same finish line.",
{h:'How I do it'},{l:['Start at the finish line and work backwards.','Give each step a name and a date.','Decide what enough looks like before you begin.','Write an if-then for anything that could go wrong.']},
{h:'Why if-then works'},"A review of 94 studies looked at plans written this way, such as \"if it's 9 AM on Monday, then I'll send the draft\". They helped people reach their goals more often than good intentions alone.",
{h:'Try this'},"Take the thing you keep putting off and finish this sentence: if it's (day and time), then I will (first small step)."],
src:[['Gollwitzer and Sheeran, 2006, a review of 94 studies','https://cancercontrol.cancer.gov/brp/research/constructs/goal_intent_attain.pdf']],next:['Read next: making room for a neurodivergent brain','#read-neurodivergent-brain']},
{id:'forty-tabs',cat:'Mind',img:'sea',t:'A mental declutter for a brain with 40 tabs open',x:'Start with your body, then close the tabs one by one.',b:[
"When my head is full, more thinking makes it fuller. So I start with my body.",
{l:['Move. A walk around the block counts.','Breathe out slowly. Take a deep breath in, top it up, then let out one long sigh. Repeat for five minutes.','Leave the room you were stuck in.','Do one small thing you\'ve been thinking about.','Notice something tiny: a leaf, a sound, the warmth of a cup.']},
{h:'Why movement comes first'},"A 2023 review pulled together 97 earlier reviews covering more than 128,000 people. Physical activity eased depression, anxiety and distress, with medium-sized effects compared with usual care.",
{h:'Why the long sigh'},"In a month-long trial, five minutes a day of this kind of breathing improved mood more than the same time spent on mindfulness meditation.",
"And one thought I keep nearby: change is the only constant. The feeling you're in will move too."],
src:[['Singh and colleagues, 2023, British Journal of Sports Medicine','https://pmc.ncbi.nlm.nih.gov/articles/PMC10579187/'],['Balban and colleagues, 2023, Cell Reports Medicine','https://doi.org/10.1016/j.xcrm.2022.100895']],next:['Add one good thing to the gratitude cloud','#tools']},
{id:'lead-teams',cat:'Consulting',img:'team',t:'How I lead across teams',x:'The hard part of a big project often sits between the teams.',b:[
"The hardest part of a big project often sits between the teams, in the handovers nobody owns. That's where I like to stand.",
{h:'How I do it'},{l:['One shared page: the goal, the owners and the open questions.',"I ask what isn't working before I ask if we're on track.",'I translate between business and technical people.','I hand over real work, then coach.']},
{h:'Why safety comes first'},"Harvard's Amy Edmondson studied 51 work teams. Where people felt safe to speak up, they learned more from mistakes and from each other, and that learning went hand in hand with better performance.",
{h:'Try this'},"Open your next status meeting with one question: what's one thing that isn't working yet? Then thank the first person who answers."],
src:[['Edmondson, 1999, Psychological Safety and Learning Behavior in Work Teams, Administrative Science Quarterly','https://doi.org/10.2307/2666999']],next:['Fifteen minutes with me','#connect']}];

window.GUIDES=[
{k:'invest',s:'Wealth',t:'From Saving to Investing',w:"The beginner's smart money guide",f:'For anyone who saves well and has never invested.',o:'Take your first step, one small amount at a time.',l:['What saving, gold, credit cards and funds are each good for','How much to invest, and when to start','A one-page plan to set up this month']},
{k:'enough',s:'Psychology',t:'The Feeling of Enough',w:'Using the good things now',f:'For anyone who keeps the best for later.',o:'Notice scarcity thinking, and enjoy life while you build it.',l:['How specialness spirals work, and how to stop one','Quality over quantity: buying what lasts','A weekly habit for enjoying what you have']},
{k:'think',s:'Business',t:'Think in Structures',w:"A consultant's way through any problem",f:'For anyone facing something that feels too big.',o:'Break any problem into parts you can solve.',l:['Writing the one-sentence question','Finding the part that matters most','Saying it in two slides']},
{k:'race',s:'Freedom',t:'Beyond the Rat Race',w:'Choosing your own pace',f:'For anyone ready to decide what matters.',o:'Work out what you want, then plan towards it.',l:['Naming your values and what comes first','Deciding where to draw the line','Saying no, kindly and quickly']}];
// Poems. The Poems page and its links appear by themselves once there is at least one here, like this:
// {t:'Title',p:"First line\nSecond line"},
// Add s:"..." with a shorter snippet for the home page if the poem is long.
window.POEMS=[
{t:"The view",p:"The closer you look,\nthe harder it is to see.\nThe farther you look,\nthe smaller you seem.\n\nThe universe has always told us\nto sit back and enjoy the view.\nIt's only us who hurry\nto an ending\nevery living thing reaches anyway."},
{t:"A new start",p:"Calm yourself down\nfor what is about to arrive.\nHold your heart.\nLet the fresh water from the skies\nwash you clean.\n\nWhat is gone might never come back,\nso why worry about a saddened past?\nBuild a new home in a foreign city.\nStare at the raindrops,\nshiny and pretty.\n\nYou could love for a thousand years,\nand maybe the next day\nnot love at all.\nIt's okay to change your heart,\nto change yourself.\n\nIt's okay to end the past.\nIt's a beautiful path\nto a new start.",s:"Build a new home in a foreign city.\nStare at the raindrops,\nshiny and pretty.\n\nIt's okay to end the past.\nIt's a beautiful path\nto a new start."},
{t:"Listen twice",p:"My sanity might look insane to you.\nThe oceans I cry\nmight be puddles to you.\n\nHush, stranger.\nListen twice before you judge."},
{t:"Calm",p:"The roar of the waves\nwhen they meet the shore.\nThe smell of soil after rain,\nand crickets whispering again.\n\nThe silence of the night,\nthe flight of birds at dawn,\nthe touch of wind on your skin,\nthe feet of a newborn.\n\nThe arms of your lover,\nwhere serenity is rediscovered.\nThe way a flower unfurls.\nPizza with extra cheese.\n\nWhat calms me is still hard to express.\nSurely an artist made all this.\nLook at the things they drew,\nand yet the best of the art\nturned out to be you.",s:"The smell of soil after rain,\nand crickets whispering again.\nThe way a flower unfurls.\nPizza with extra cheese.\n\nWhat calms me is still hard to express."},
{t:"The brighter side",p:"One day you'll look back\nat the fights you shouldn't have fought,\nthe friends you shouldn't have let go,\nand everything you'd do better\nif only you knew.\n\nBut look at the brighter side.\nYou made that one real friend.\nYou got the degree\nyou thought would be no use,\nand you went to Disneyland,\nlike you always wanted.\n\nMaybe you were lucky enough\nto see the northern lights,\nor the comet that comes\nonce in a thousand years.",s:"But look at the brighter side.\nYou made that one real friend.\nYou got the degree\nyou thought would be no use,\nand you went to Disneyland,\nlike you always wanted."}];

// Travel photos. The photo strip appears once there is at least one here. Put the picture in assets/img, then add:
// ['file-name-without-.jpg','Caption','What the picture shows, for people who can\'t see it'],
window.PHOTOS=[
['stone-arch', 'Through the rock', 'Shazmeen leaning out of an arch of pale weathered stone, arms stretched to both sides'],
['big-sky', 'More sky than plans', 'Shazmeen from behind on a dirt trail through golden brush, under a huge blue sky with bright clouds'],
['canyon', 'Following the light', 'Shazmeen from behind inside a glowing orange slot canyon, one hand on the rock'],
['autumn', 'Autumn, up close', 'Shazmeen laughing behind a yellow maple leaf under a red and orange tree'],
['stars', 'Worth staying up for', 'A dark blue night sky full of stars'],
['lake-path', 'Last of the snow', 'Shazmeen on a lakeside path, one arm in the air holding an orange hat, patches of snow behind']];
