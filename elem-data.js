/* ELEMENTARY (A1-A2) lesson data.
   S: [korean, english]            sentences (spaces split the word chips)
   C: [english, before, answer, after, [wrong choices]]   fill-in-the-blank
   V: [korean, english]            vocabulary
   Sentences follow the basic polite (-요) style. Have a native speaker or the National Institute of Korean Language
   dictionary check them before a public release. */
window.ELEM=(function(){
const L=(id,title,note,V,S,C)=>({id,title,el:1,note,V,S,C});
return [
{id:'E1',name:'Hello & I Am',ic:'안녕',L:[
 L('E1A','I am a ...',{title:'Saying who you are',big:'이에요 / 예요',lines:['저는 = I (as the topic). The small 는 marks the topic.','Add 이에요 after a noun that ends in a consonant, and 예요 after a vowel.','학생 + 이에요 = 학생이에요 · 의사 + 예요 = 의사예요']},
  [['저','I'],['학생','student'],['선생님','teacher'],['회사원','office worker'],['의사','doctor'],['미국','America'],['사람','person']],
  [['저는 학생이에요.','I am a student.'],['저는 선생님이에요.','I am a teacher.'],['저는 회사원이에요.','I am an office worker.'],['저는 미국 사람이에요.','I am an American.'],['저는 의사예요.','I am a doctor.']],
  [['I am a student.','저','는',' 학생이에요.',['를','에']],['I am a doctor.','저는 의사','예요','.',['이에요','은']],['I am a teacher.','저는 선생님','이에요','.',['예요','을']]]),
 L('E1B','Hello & names',{title:'Greetings and names',big:'안녕하세요',lines:['안녕하세요 means hello. You can use it any time of day.','이름이 뭐예요? asks for a name. 제 이름은 ... answers.','아니에요 = is not. Put 이 or 가 before it: 한국 사람이 아니에요.']},
  [['안녕하세요','hello'],['반가워요','glad to meet you'],['이름','name'],['제','my'],['네','yes'],['아니요','no'],['한국','Korea']],
  [['안녕하세요.','Hello.'],['만나서 반가워요.','Nice to meet you.'],['이름이 뭐예요?','What is your name?'],['제 이름은 민수예요.','My name is Minsu.'],['저는 한국 사람이 아니에요.','I am not Korean.']],
  [['My name is Minsu.','제 이름','은',' 민수예요.',['가','를']],['I am not Korean.','저는 한국 사람','이',' 아니에요.',['가','를']],['What is your name?','이름이 ','뭐','예요?',['어디','얼마']]])]},
{id:'E2',name:'What Is This?',ic:'이것',L:[
 L('E2A','This and that',{title:'This, that, that over there',big:'이것 그것 저것',lines:['이것 = this, 그것 = that (near you), 저것 = that over there.','In speech people say 이게 뭐예요? = What is this?','Add 은 or 는 to make it the topic: 이것은 책이에요.']},
  [['이것','this'],['그것','that'],['저것','that over there'],['뭐','what'],['책','book'],['가방','bag'],['휴대폰','phone'],['물','water']],
  [['이게 뭐예요?','What is this?'],['이것은 책이에요.','This is a book.'],['그것은 가방이에요.','That is a bag.'],['저것은 휴대폰이에요.','That over there is a phone.'],['이것은 물이에요.','This is water.']],
  [['This is a book.','이것','은',' 책이에요.',['를','에']],['That is a bag.','그것','은',' 가방이에요.',['를','에']],['This is water.','이것은 물','이에요','.',['예요','를']]]),
 L('E2B','This book, that bag',{title:'이 / 그 / 저 + noun',big:'이 책',lines:['이, 그, 저 go in front of a noun: 이 책 (this book), 그 가방 (that bag).','이것 stands alone. 이 always needs a noun after it.','Describing words: 재미있어요 (is fun), 커요 (is big), 작아요 (is small).']},
  [['이','this (+ noun)'],['그','that (+ noun)'],['저','that over there (+ noun)'],['재미있어요','is fun'],['커요','is big'],['작아요','is small'],['사람','person']],
  [['이 책은 재미있어요.','This book is fun.'],['그 가방은 커요.','That bag is big.'],['저 사람은 선생님이에요.','That person over there is a teacher.'],['이 휴대폰은 작아요.','This phone is small.'],['저 가방은 커요.','That bag over there is big.']],
  [['This bag is big.','이 가방','은',' 커요.',['를','에']],['That person is a teacher.','그 사람','은',' 선생님이에요.',['를','에']],['This phone is small.','이 휴대폰','은',' 작아요.',['를','로']]])]},
{id:'E3',name:'Ordering & Prices',ic:'주세요',L:[
 L('E3A','Please give me',{title:'Ordering with 주세요',big:'주세요',lines:['Use 을 after a consonant and 를 after a vowel to mark what you want: 물을, 커피를.','주세요 = please give me.','You can also say the item and a number: 주스 하나 주세요 = One juice, please.']},
  [['커피','coffee'],['물','water'],['김밥','kimbap'],['주스','juice'],['주세요','please give me'],['하나','one']],
  [['커피를 주세요.','Coffee, please.'],['물을 주세요.','Water, please.'],['김밥을 주세요.','Kimbap, please.'],['주스 하나 주세요.','One juice, please.'],['커피 하나 주세요.','One coffee, please.']],
  [['Coffee, please.','커피','를',' 주세요.',['을','는']],['Water, please.','물','을',' 주세요.',['를','는']],['Kimbap, please.','김밥','을',' 주세요.',['를','가']]]),
 L('E3B','How much?',{title:'Asking prices',big:'얼마예요?',lines:['얼마예요? = How much is it? 이거 얼마예요? = How much is this?','Prices use the Sino-Korean numbers: 천 (1,000), 이천 (2,000), 오천 (5,000), 만 (10,000). 원 = won.','너무 = too, 비싸요 = is expensive, 싸요 = is cheap.']},
  [['얼마','how much'],['이거','this (thing)'],['원','won'],['천','thousand'],['만','ten thousand'],['비싸요','is expensive'],['싸요','is cheap'],['너무','too / very']],
  [['이거 얼마예요?','How much is this?'],['오천 원이에요.','It is 5,000 won.'],['만 원이에요.','It is 10,000 won.'],['너무 비싸요.','It is too expensive.'],['이 가방은 싸요.','This bag is cheap.']],
  [['How much is this?','이거 얼마','예요','?',['이에요','를']],['It is 5,000 won.','오천 원','이에요','.',['예요','를']],['It is 10,000 won.','만 원','이에요','.',['예요','가']]])]},
{id:'E4',name:'Where Is It?',ic:'어디',L:[
 L('E4A','Where & there is',{title:'어디 and 있어요 / 없어요',big:'있어요',lines:['어디 = where. 화장실이 어디예요? = Where is the restroom?','있어요 = there is, 없어요 = there is not. The thing takes 이 (after a consonant) or 가 (after a vowel).','에 marks the place: 여기에 = here.']},
  [['화장실','restroom'],['어디','where'],['여기','here'],['저기','over there'],['편의점','convenience store'],['은행','bank'],['지하철역','subway station'],['있어요','there is'],['없어요','there is not']],
  [['화장실이 어디예요?','Where is the restroom?'],['여기에 편의점이 있어요.','There is a convenience store here.'],['저기에 은행이 있어요.','There is a bank over there.'],['여기에 화장실이 없어요.','There is no restroom here.'],['지하철역은 어디예요?','Where is the subway station?']],
  [['There is a convenience store here.','여기','에',' 편의점이 있어요.',['를','가']],['Where is the restroom?','화장실','이',' 어디예요?',['가','를']],['There is a bank over there.','저기에 은행','이',' 있어요.',['가','를']]]),
 L('E4B','On, under, next to',{title:'Position words',big:'위 아래 옆',lines:['Position words come after the noun and before 에: 책상 위에 = on the desk.','위 (on), 아래 (under), 앞 (in front), 뒤 (behind), 옆 (next to), 안 (inside).','Pattern: [thing]이/가 [place word]에 있어요.']},
  [['위','on / above'],['아래','under'],['앞','in front'],['뒤','behind'],['옆','next to'],['안','inside'],['책상','desk'],['학교','school'],['정류장','bus stop']],
  [['가방이 책상 위에 있어요.','The bag is on the desk.'],['은행은 편의점 옆에 있어요.','The bank is next to the convenience store.'],['학교 앞에 버스 정류장이 있어요.','There is a bus stop in front of the school.'],['책이 가방 안에 있어요.','The book is inside the bag.'],['휴대폰이 책 아래에 있어요.','The phone is under the book.']],
  [['The bag is on the desk.','가방이 책상 ','위','에 있어요.',['아래','안']],['The book is inside the bag.','책이 가방 ','안','에 있어요.',['옆','뒤']],['The bank is next to the convenience store.','은행은 편의점 ','옆','에 있어요.',['위','안']]])]},
{id:'E5',name:'Getting Around',ic:'가요',L:[
 L('E5A','Go & take',{title:'Going and riding',big:'에 가요',lines:['Use 에 with a place you go to: 공항에 가요 = I go to the airport.','가요 = go, 와요 = come, 타요 = ride or take.','What you ride takes 을 or 를: 지하철을 타요, 택시를 타요.']},
  [['가요','go'],['와요','come'],['타요','ride / take'],['공항','airport'],['서울','Seoul'],['명동','Myeongdong'],['지하철','subway'],['택시','taxi'],['어떻게','how']],
  [['저는 공항에 가요.','I go to the airport.'],['저는 지하철을 타요.','I take the subway.'],['택시를 타요.','I take a taxi.'],['명동에 어떻게 가요?','How do I get to Myeongdong?'],['버스를 타요.','I take the bus.']],
  [['I go to Seoul.','저는 서울','에',' 가요.',['를','이']],['I take the subway.','저는 지하철','을',' 타요.',['를','에']],['I take a taxi.','택시','를',' 타요.',['을','에']]]),
 L('E5B','At a place',{title:'에서: where you do something',big:'에서',lines:['에서 marks WHERE an action happens: 학교에서 공부해요 = I study at school.','에 is for going to a place. 에서 is for doing something at a place.','내려요 = get off, 만나요 = meet.']},
  [['에서','at (place of action)'],['공부해요','study'],['내려요','get off'],['만나요','meet'],['친구','friend'],['카페','cafe'],['식당','restaurant']],
  [['저는 학교에서 공부해요.','I study at school.'],['여기에서 버스를 타요.','I take the bus here.'],['어디에서 내려요?','Where do I get off?'],['공항에서 만나요.','Let us meet at the airport.'],['친구를 카페에서 만나요.','I meet my friend at a cafe.']],
  [['I study at school.','저는 학교','에서',' 공부해요.',['에','를']],['I take the bus here.','여기','에서',' 버스를 타요.',['에','를']],['Let us meet at the airport.','공항','에서',' 만나요.',['를','이']]])]},
{id:'E6',name:'Time & Days',ic:'시',L:[
 L('E6A','What time?',{title:'Clock time',big:'몇 시예요?',lines:['Hours use native Korean numbers: 한 (1), 두 (2), 세 (3), 네 (4), 다섯 (5), 여섯 (6), 일곱 (7), 여덟 (8), 아홉 (9), 열 (10), 열한 (11), 열두 (12).','몇 시예요? = What time is it? 세 시예요 = It is three o\'clock.','시 + 에 = at that time: 일곱 시에 일어나요 = I wake up at seven.']},
  [['몇','what / how many'],['시','o\'clock'],['세','three'],['일곱','seven'],['아홉','nine'],['열두','twelve'],['일어나요','wake up'],['점심','lunch'],['먹어요','eat']],
  [['지금 몇 시예요?','What time is it now?'],['지금 세 시예요.','It is three o\'clock now.'],['일곱 시에 일어나요.','I wake up at seven.'],['아홉 시에 학교에 가요.','I go to school at nine.'],['열두 시에 점심을 먹어요.','I eat lunch at twelve.']],
  [['I wake up at seven.','일곱 시','에',' 일어나요.',['를','가']],['I eat lunch at twelve.','열두 시에 점심','을',' 먹어요.',['를','에']],['It is three o\'clock.','지금 세 시','예요','.',['이에요','를']]]),
 L('E6B','Days of the week',{title:'Days and dates',big:'월요일',lines:['월요일 Mon, 화요일 Tue, 수요일 Wed, 목요일 Thu, 금요일 Fri, 토요일 Sat, 일요일 Sun.','무슨 요일이에요? = What day is it?','오늘 = today, 내일 = tomorrow, 어제 = yesterday, 주말 = weekend.']},
  [['오늘','today'],['내일','tomorrow'],['어제','yesterday'],['주말','weekend'],['월요일','Monday'],['금요일','Friday'],['토요일','Saturday'],['쉬어요','rest'],['휴가','day off']],
  [['오늘은 무슨 요일이에요?','What day is it today?'],['오늘은 월요일이에요.','Today is Monday.'],['내일은 금요일이에요.','Tomorrow is Friday.'],['주말에 쉬어요.','I rest on the weekend.'],['오늘은 휴가예요.','Today is a day off.']],
  [['Today is Monday.','오늘은 월요일','이에요','.',['예요','를']],['I rest on the weekend.','주말','에',' 쉬어요.',['를','가']],['Today is a day off.','오늘은 휴가','예요','.',['이에요','를']]]),
 L('E6C','What did you do?',{title:'Past tense',big:'-았어요 / -었어요',lines:['Past tense: 가다 → 갔어요, 보다 → 봤어요, 먹다 → 먹었어요, 쉬다 → 쉬었어요, 만나다 → 만났어요, 공부하다 → 공부했어요.','Put 어제 (yesterday) in front to say what you did.','Each verb has its own ending shape, so learn them as pairs.']},
  [['갔어요','went'],['봤어요','watched / saw'],['먹었어요','ate'],['만났어요','met'],['쉬었어요','rested'],['공부했어요','studied'],['영화','movie'],['집','home'],['한국어','Korean language']],
  [['어제 친구를 만났어요.','I met a friend yesterday.'],['어제 영화를 봤어요.','I watched a movie yesterday.'],['어제 집에서 쉬었어요.','I rested at home yesterday.'],['저는 어제 한국어를 공부했어요.','I studied Korean yesterday.'],['어제 김밥을 먹었어요.','I ate kimbap yesterday.']],
  [['I watched a movie yesterday.','어제 영화를 ','봤어요','.',['봐요','볼 거예요']],['I ate kimbap yesterday.','어제 김밥을 ','먹었어요','.',['먹어요','먹을 거예요']],['I met a friend yesterday.','어제 친구를 ','만났어요','.',['만나요','만날 거예요']]])]},
{id:'E7',name:'Likes & Wants',ic:'좋아',L:[
 L('E7A','I like ...',{title:'Likes and not doing',big:'좋아해요',lines:['좋아해요 = like. The thing you like takes 을 or 를: 김밥을 좋아해요.','Put 안 before a verb to say you do not do it: 안 먹어요 = I do not eat.','마셔요 = drink, 먹어요 = eat.']},
  [['좋아해요','like'],['음식','food'],['고기','meat'],['과일','fruit'],['안','not (before a verb)'],['마셔요','drink'],['김치','kimchi']],
  [['저는 김밥을 좋아해요.','I like kimbap.'],['저는 커피를 마셔요.','I drink coffee.'],['저는 고기를 안 먹어요.','I do not eat meat.'],['저는 과일을 좋아해요.','I like fruit.'],['저는 김치를 안 좋아해요.','I do not like kimchi.']],
  [['I like kimbap.','저는 김밥','을',' 좋아해요.',['를','가']],['I like fruit.','저는 과일','을',' 좋아해요.',['를','가']],['I do not eat meat.','저는 고기를 ','안',' 먹어요.',['을','에']]]),
 L('E7B','I want to ...',{title:'-고 싶어요',big:'-고 싶어요',lines:['Verb stem + 고 싶어요 = I want to ... 가다 → 가고 싶어요, 먹다 → 먹고 싶어요.','It is perfect for travel wishes.','한국어를 배우고 싶어요 = I want to learn Korean.']},
  [['배워요','learn'],['한국어','Korean language'],['쉬어요','rest'],['사진','photo'],['찍어요','take (a photo)'],['불고기','bulgogi'],['한국','Korea']],
  [['저는 한국에 가고 싶어요.','I want to go to Korea.'],['저는 한국어를 배우고 싶어요.','I want to learn Korean.'],['불고기를 먹고 싶어요.','I want to eat bulgogi.'],['저는 쉬고 싶어요.','I want to rest.'],['사진을 찍고 싶어요.','I want to take photos.']],
  [['I want to go to Korea.','저는 한국에 가','고',' 싶어요.',['서','는']],['I want to eat bulgogi.','불고기를 먹','고',' 싶어요.',['서','지']],['I want to rest.','저는 쉬','고',' 싶어요.',['서','는']]])]},
{id:'E8',name:'Plans & Reasons',ic:'계획',L:[
 L('E8A','I will ...',{title:'Plans with -(으)ㄹ 거예요',big:'-(으)ㄹ 거예요',lines:['Verb stem + (으)ㄹ 거예요 = I will ... or I am going to ...','Stem ends in a vowel: add ㄹ 거예요. 가다 → 갈 거예요, 만나다 → 만날 거예요, 공부하다 → 공부할 거예요.','Stem ends in a consonant: add 을 거예요. 먹다 → 먹을 거예요.']},
  [['내일','tomorrow'],['친구','friend'],['저녁','evening / dinner'],['다음 주','next week'],['부산','Busan'],['갈 거예요','will go'],['만날 거예요','will meet'],['먹을 거예요','will eat']],
  [['내일 서울에 갈 거예요.','I will go to Seoul tomorrow.'],['주말에 친구를 만날 거예요.','I will meet a friend on the weekend.'],['저녁에 불고기를 먹을 거예요.','I will eat bulgogi tonight.'],['다음 주에 부산에 갈 거예요.','I will go to Busan next week.'],['내일 한국어를 공부할 거예요.','I will study Korean tomorrow.']],
  [['I will go to Seoul tomorrow.','내일 서울에 ','갈 거예요','.',['갔어요','가고 싶어요']],['I will eat bulgogi tonight.','저녁에 불고기를 ','먹을 거예요','.',['먹었어요','먹고 싶어요']],['I will meet a friend on the weekend.','주말에 친구를 ','만날 거예요','.',['만났어요','만나고 싶어요']]]),
 L('E8B','Because ...',{title:'Reasons with -아서 / -어서',big:'-아서 / -어서',lines:['Stem + 아서/어서 = because / so. First the reason, then the result.','Last vowel ㅏ or ㅗ: 아서 (와서, 고파서). Other vowels: 어서. 하다 becomes 해서.','비가 와서 집에 있어요 = It rains, so I stay home.']},
  [['배가 고파요','I am hungry'],['비','rain'],['와요','it comes / falls'],['피곤해요','am tired'],['길이 막혀요','the road is jammed'],['집','home'],['지하철','subway']],
  [['배가 고파서 김밥을 먹어요.','I am hungry, so I eat kimbap.'],['비가 와서 집에 있어요.','It rains, so I stay home.'],['피곤해서 쉬어요.','I am tired, so I rest.'],['길이 막혀서 지하철을 타요.','The road is jammed, so I take the subway.'],['비가 와서 택시를 타요.','It rains, so I take a taxi.']],
  [['It rains, so I stay home.','비가 ','와서',' 집에 있어요.',['오서','와요']],['I am tired, so I rest.','','피곤해서',' 쉬어요.',['피곤하서','피곤해요']],['I am hungry, so I eat kimbap.','배가 ','고파서',' 김밥을 먹어요.',['고프어서','고파요']]]),
 {id:'E8C',title:'Elementary Challenge',el:1,chal:1,min:.8}]}
];})();
