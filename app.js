'use strict';
const knowledge=[
['FGO','今回の公式あらすじで冤罪をかけられたことが明かされているのは？',['マシュ・キリエライト','レオナルド・ダ・ヴィンチ','アルクェイド・ブリュンスタッド'],0,'マシュを含む3騎が被告人となる。残る2騎の正体はここでは推測しない。'],
['FGO','今回、ダンテと法律事務所を営むモリアーティのクラスは？',['アーチャー','ルーラー','キャスター'],1,'公式キャラクター紹介では若きモリアーティ（ルーラー）。年長のアーチャーとは区別しよう。'],
['FGO','マシュの代表的なクラスは？',['セイバー','アヴェンジャー','シールダー'],2,'マシュは盾を使うシールダー。'],
['FGO','第1.5部でモリアーティと関わる舞台として有名なのは？',['新宿','アガルタ','下総国'],0,'亜種特異点Ⅰ「新宿幻霊事件」。ゲーム本編を振り返るならここから。'],
['文学','ダンテの代表作は？',['失楽園','神曲','デカメロン'],1,'『神曲』はダンテの代表作。地獄・煉獄・天国を巡る叙事詩。'],
['文学','『神曲』の三部を正しい順に並べると？',['天国・地獄・煉獄','煉獄・地獄・天国','地獄・煉獄・天国'],2,'地獄篇から始まり、煉獄篇、天国篇へ進む。'],
['文学','『神曲』地獄篇でダンテを導く古代ローマの詩人は？',['ウェルギリウス','ルクレティウス','オウィディウス'],0,'ウェルギリウスが地獄と煉獄の旅を導く。'],
['文学','ダンテの地獄の圏は大きくいくつに分かれる？',['7','9','12'],1,'地獄には9つの圏がある。深部の第9圏は裏切りに関係する。'],
['文学','ホームズに対抗するモリアーティ教授を創作した作家は？',['アガサ・メアリ・クリスティ','エドガー・アラン・ポー','アーサー・コナン・ドイル'],2,'ドイルの「最後の事件」でモリアーティが重要な役割を果たす。'],
['文学','原典の「最後の事件」で、ホームズはモリアーティを何にたとえる？',['巣の中央にいる蜘蛛','空高く舞う一羽の鷹','森の奥深くに潜む狼'],0,'犯罪組織を操る頭脳を蜘蛛の巣の中心にたとえている。今回の物語との関係は未確認。'],
['推理','「冤罪」とは、一般にどのような状態を指す？',['正当な理由なく裁判を欠席すること','無実の人が罪に問われること','事件の証拠を集めて裁判所に出すこと'],1,'罪を犯していない人が、犯人として扱われたり有罪とされたりすること。疑われただけの段階は「容疑」と呼んで区別する。推理では思い込みと事実を分けよう。'],
['推理','証言が食い違ったとき、最初に確認するとよいものは？',['話した人の声の大きさと話し方','話した人の評判や第一印象の良さ','時刻・場所・観察できた範囲'],2,'客観的条件を表にして照合すると矛盾が見つかりやすい。']
];
const puzzles=[
['初級','文字抽出','各単語の頭文字を上から読むと？','しお\nろうそく\nねこ\nこおり',['しろねこ','白猫'],'最初の1文字だけ。','し・ろ・ね・こ → しろねこ。'],
['初級','逆読み','右から左に読んでできる言葉は？','ぎか',['かぎ','鍵'],'文字の順番を反対に。','ぎ・か を逆にすると、か・ぎ。'],
['初級','数字変換','A=1、B=2、…、Z=26。次を英単語に。','11 - 5 - 25',['key'],'11番目のアルファベットはK。','11=K、5=E、25=Y。'],
['初級','法則性','空欄に入る数字は？','2, 6, 12, 20, 30, ？',['42'],'隣り合う数の差を見よう。','差は4,6,8,10と2ずつ増える。次は+12なので42。'],
['初級','観察','同じ記号を2個ずつペアで消す。最後に残る記号は？','○ △ □ ○ ☆ □ △',['☆','★','星','ほし'],'各記号の個数を数える。','○・△・□は2個ずつ。☆のみ1個。'],
['中級','座標','左が行、上が列。指定された順番で読むと？','　 1　2　3\nA　か　い　と\nB　け　つ　り\nC　し　ん　う\n\nA1 → C2 → B1 → A2',['かんけい','関係'],'A1は一番上の左。','か・ん・け・い となる。'],
['中級','シフト暗号','アルファベットを1文字ずつ前に戻すと何になる？','E P P S',['door'],'Eの1つ前はD。','E→D、P→O、P→O、S→R。'],
['中級','順序','4人が一列に並ぶ。左から並べた順を英字4文字で答えよ。','AはBの左。CはDの右。BはDのすぐ左。',['abdc'],'BとDをひとまとまりに。','A ＜ B ＜ D ＜ C で一意に決まる。'],
['中級','選択論理','箱A・B・Cのうち鍵は1つだけ。下の札はすべて真実。鍵はどの箱？','Aの札：鍵はBにない。\nBの札：鍵はAにない。\nCの札：鍵はCかBにある。',['c','箱c','cの箱'],'最初の2枚で候補を消す。','鍵はBでもAでもないのでC。3枚目とも一致。'],
['中級','組み合わせ','SからGまでの最少移動回数は？','S―A―B―G\nS―C―G\nA―C\n（横線で結ばれた地点間を1回で移動）',['2','2回'],'経由地点の少ない道を探す。','S→C→G の2回。'],
['中級','条件整理','3人は鍵・地図・手紙を1つずつ持つ。Aは鍵ではない。Bは手紙でも鍵でもない。鍵を持つのは？','A・B・Cから1人を英字で回答。',['c'],'Bの持ち物を確定させる。','Bは地図、Aは手紙、Cは鍵。'],
['中級','複合暗号','数字を英字に変換（A=1）。その後、文字を逆順にして答えよ。','8 - 20 - 21 - 18 - 20',['truth'],'まず数字を1つずつ英字に変換しよう。','8=H, 20=T, 21=U, 18=R, 20=T → HTURT → TRUTH。'],
['中級','時刻推理','時計が15分進んでいる。表示は18:05。そこから実際に20分後の正しい時刻は？','24時間制 HH:MM で回答。',['18:10','1810','18時10分'],'まず表示を正しい時刻に戻す。','実時刻は17:50。20分後は18:10。']
];
const cases=[
['証言照合','記録簿の時刻だけから確実に言えることは？',['イオは18:05に資料庫にいた','イオは18:05に閲覧室にいた','イオは17:55から18:15まで閲覧室にいた'],1,'18:05の所在記録ではイオが閲覧室にいたことが確認できる。18:15までいたとは断定できない。'],
['物証','封印箱を開けるために必要だった物は？',['金色のカード','銀色の鍵','青色の封筒'],1,'箱の説明に銀色の鍵以外では開かないと記載されている。'],
['矛盾','記録と明確に矛盾する証言者は？',['イオ','レン','ミナ'],1,'レンは18:05にイオを資料庫で見たと主張したが、記録ではイオは閲覧室にいた。'],
['推理','盗難が起きた18:05に資料庫にいたと記録されている人物は？',['イオ','レン','ミナ'],1,'資料庫にいたことが確認できるのはレン。だが、それだけでは盗んだ証拠にはならない。'],
['最終判断','現時点で最も妥当な結論は？',['レンの証言は誤りなので、レンが犯人だと確定できる','記録が正確なので、イオの容疑は完全に晴れて事件は解決','イオへの疑いは弱まるが犯人確定には追加証拠が必要'],2,'記録はイオへの疑いを弱め、レンの証言の矛盾を示す。犯人の特定には鍵の使用記録や目撃証言などの追加証拠が必要。']
];
const checkItems=['チケットの表示・分配を確認した','集合時刻・会場・経路を仲間と共有した','開演10分前までに受付できるよう余裕を確保した','知識復習と謎解き練習をひと通り試した','当日の写真・ネタバレのルールを確認した','一般チケットのチーム分けと荷物の預かり可否を確認した'];
puzzles.push(
['上級','連鎖A・灯','灯の札：4文字の合言葉を復元せよ。','書庫の札：QNBM\n\n記録1：暗号を書くときは、元の英字をアルファベット順に1つ進めた。\n記録2：その後、鏡に映すように文字列の順を逆にした。\n\n解読した英単語を入力。',['lamp'],'暗号化と逆の順番で2つの操作を戻そう。','QNBMを逆順にするとMBNQ。1文字ずつ戻すとLAMP。'],
['上級','連鎖B・鍵','鍵の札：反転した道順から3文字を拾え。','北を上とする地図\nX　K　E\nN　●　Y\nR　V　T\n\n●から出発。地図を持った人物は南を上にしていた。その人物の「下 → 左 → 上」の指示を、北を上にした地図で実行し、各到着地点の英字を順に読め。',['key'],'南を上にすると、上下だけでなく左右も反転する。','北が上の地図では上→右→下。K、E、Yに到着。'],
['上級','連鎖C・地図','地図の札：右半分を左に折り、窓から見える3文字を読め。','縦の中央線で右側を左に折る。○は切り抜かれた窓。折り重ねた後、窓から見える文字を上の行から順に読む。',['map'],'右の6列目は左の1列目、5列目は2列目、4列目は3列目に重なる。','1行目の2列目=M、2行目の3列目=A、3行目の1列目=P。'],
['上級','連鎖D・封印','封印の札：窓付きの板を時計回りに90度回せ。','下の固定文字盤を使い、窓付きの板だけを時計回りに90度回転したときに見える文字を、上から下・同じ行は左から右の順で読む。',['seal'],'元の窓の行r・列cは、時計回りの90度回転で行c・列(5-r)へ移る。','90度回転後の窓は(1,3),(1,4),(2,4),(3,3)。S、E、A、Lを読む。0°のLOCKは別の単語。'],
['上級','連鎖・最終謎','最終指令：4枚の札を合わせて合言葉を完成させよ。','4枚の札A〜Dをクリアして、英単語を揃える。\n\n開錠台には4枚の札を左から横一列に置く。\n・封印は鍵のすぐ左。\n・灯は地図のすぐ右。\n・地図は封印より左。\n\n台の刻印：1｜2｜1｜1\n左から各札の合言葉の指定位置の文字を拾う。\n\n4文字の英単語を入力。',['mask'],'封印・鍵と地図・灯をそれぞれ2枚一組として並べよう。刻印は各単語内の文字位置。','並びは地図・灯・封印・鍵。MAPのM、LAMPのA、SEALのS、KEYのKを順に抜くとMASK。']
);
puzzles.push(
['初級','規則発見','共通の一字：例と同じ規則で「？」に入る漢字は？','例：本・曜・記 → 日\n例：生・年・期 → 学\n\n車・話・池 → ？',['電'],['例の答えを、左の3つの字それぞれと組み合わせて読んでみよう。','答えの字を前に置くと、3つとも熟語になる。'],'電車・電話・電池。答えの字を前に置くと3つとも熟語になる（日本・日曜・日記、学生・学年・学期）。'],
['初級','規則発見','曜日の数：「？」に入る数は？','例：日 → 7\n例：水 → 3\n例：金 → 5\n\n火 ＋ 木 → ？',['6','６','六'],['漢字は曜日の頭文字。','月曜を1として数える。'],'月曜=1として数えると、火=2、木=4。合計6。'],
['中級','規則発見','ずれた音：「？」に入る言葉は？','例：あさ → いし\n例：かた → きち\n例：なつ → にて\n\nさか → ？',['しき','四季'],['左右で、子音（行）は変わっていない。','母音を「あ→い」「う→え」のように一つ後ろへ進める。'],'各文字を同じ行のまま一段下げる（さ→し、か→き）。答えはしき。'],
['中級','規則発見','字の数え方：「？」に入る数は？','例：一 → 1\n例：十 → 2\n例：口 → 3\n\n田 → ？',['5','５','五'],['口は辺が4本に見えるのに3。見た目の線の数ではない。','書くときに何回で書くか。'],'画数。口は3画、田は5画。'],
['中級','規則発見','英字の重さ：「？」に入る数は？','例：BAD → 7\n例：CAB → 6\n例：ACE → 9\n\nFACE → ？',['15','１５'],['A・B・Cの重さを例から決めよう。','A=1、B=2…のアルファベット順の数を足す。'],'F=6、A=1、C=3、E=5。合計15。'],
['中級','規則発見','押す回数：「？」に入る言葉は？','例：2-1　5-4 → かね\n例：4-5　6-1 → とは\n\n3-1　2-3　9-1 → ？',['さくら','桜'],['左の数字は「あかさたな…」の何番目の行か。','右の数字はその行の何文字目か。携帯電話のかな入力と同じ。'],'2=か行、4=た行、5=な行、6=は行なので3=さ行、9=ら行。さ（1）く（3）ら（1）。'],
['上級','規則発見','二つの規則：「？」に入る言葉は？','例：かたな → なか\n例：たまご → ごま\n例：たいこ → こい\n\nたぬき → ？',['きぬ','絹'],['どの例にも共通して含まれる1文字がある。','その1文字を消してから、もう一つ操作をしている。'],'「た」を抜いて（ぬき）、逆から読む（きぬ）。規則が2つ重なる型。'],
['上級','規則発見','逆さの数：「？」に入る数は？','例：16 → 91\n例：68 → 89\n例：19 → 61\n\n86 → ？',['98','９８'],['数字の並びを逆にするだけでは 16 → 61 になり、例と合わない。','紙を上下逆さに回して見たときの数字（6と9が入れ替わる）。'],'180度回して読む。86を逆さにすると、並びが入れ替わり6が9になるので98。']
);
cases.push(
['事件B・照合','文書の消失時刻18:20に、ルカはどこにいたと確実に分かる？',['保管室','受付','中庭'],2,'独立した所在記録Bでは中庭。レンの報告は保管室としているので矛盾する。'],
['事件C・物証','18:40の改ざん報告と矛盾する資料の組み合わせは？',['レンの報告と所在記録C','レンの報告と文書Bの色','レンの報告と銀鍵の説明'],0,'報告ではノアが記録室にいたが、同時刻の所在記録Cでは食堂。'],
['事件横断','A・B・Cの報告で共通する特徴は？',['3件とも発生時刻が同じで、同じ部屋で起きている','レンの目撃報告が、3件とも所在記録と矛盾する','3件とも銀色の鍵が使われ、箱が開けられている'],1,'3件ともレンの現場目撃報告と独立記録に矛盾がある。時刻・対象物は異なる。'],
['追加証拠','監査記録を加えたとき、何が証明できる？',['レンが3件の事実と異なる報告を送信した','レンが3件すべての盗難と改ざんを実行した','被告人3人が共謀して報告を書き換えた'],0,'監査記録は本人認証と送信者を確認するもの。盗難・改ざんそのものの実行者までは確定しない。'],
['事件横断・最終判断','最も妥当な結論は？',['3件の報告が誤っているため、3件の元の事件が起きなかったと判断できる','誤った報告の送信者はレン。元の事件の実行者は追加証拠が必要','3件の現場にいたことから、レンには3件とも動機があったと判断できる'],1,'事実と異なる報告の送信者と、実際に物を盗む・改ざんする行為の実行者を区別する。初期の容疑を再検討する根拠は揃った。'],
['事件横断・証拠の限界','レンは3件すべての発生時刻に各現場にいた。所在記録から導ける最も適切な判断は？',['レンには関与の機会があったが、所在だけで実行は確定できない','レンの現場所在は3件とも確認できるので、3件で同一の手段が用いられたと判断できる','レンが現場にいたことは確認できるが、目撃報告の検証には所在記録を利用できない'],0,'所在記録は現場にいた機会と報告との矛盾を示す。具体的な行為・方法・動機の証明には別の証拠が必要。']
);
const SKILL_BY_ID={k:'知識',c:'照合'};
const PUZZLE_SKILLS=['文字操作','文字操作','文字操作','規則発見','観察','文字操作','文字操作','論理','論理','論理','論理','文字操作','論理','文字操作','図形','図形','図形','連鎖'];
function skillOf(id){const p=id[0],n=Number(id.slice(1));if(p==='p')return PUZZLE_SKILLS[n]||'規則発見';return SKILL_BY_ID[p]||'その他'}
function pickNext(ids,info){const agg={};ids.forEach(id=>{const k=skillOf(id),a=agg[k]||(agg[k]={total:0,mastered:0});a.total++;const x=info(id);if(x.self||x.reviewOk)a.mastered++});const order=Object.keys(agg).sort((x,y)=>agg[x].mastered/agg[x].total-agg[y].mastered/agg[y].total);for(const k of order){const inSkill=ids.filter(id=>skillOf(id)===k),fresh=inSkill.find(id=>!info(id).done);if(fresh)return {skill:k,id:fresh,kind:'new'};const again=inSkill.find(id=>{const x=info(id);return !x.self&&!x.reviewOk});if(again)return {skill:k,id:again,kind:'review'}}return null}
const MOCK_LIMIT_MS=30*60*1000;
const mockPuzzles=[
{id:'a',mark:'◆',title:'書記の帳簿',skill:'規則発見',lines:['さくら → さら','とまと → とと','みかん → みん','つなみ → ？'],answers:['つみ','罪'],hints:['左右の文字数を比べる。','3文字のうち、毎回同じ位置の1文字が消えている。','答え：つみ。真ん中の1文字を抜く。'],traps:{}},
{id:'b',mark:'●',title:'二枚の透かし紙',skill:'図形',lines:['同じ封筒に、紙が2枚入っていた。'],sheets:[['○','■','■','■','○','■','○','■','○'],['し','あ','な','ま','ょ','り','う','ほ','こ']],answers:['しょうこ','しようこ','証拠'],hints:['2枚とも3×3で、大きさが同じ。','○は切り抜かれた穴。○の紙を、文字の紙にぴったり重ねる。','答え：しょうこ。○から見える文字を上の行から読む。'],traps:{}},
{id:'c',mark:'▲',title:'三人の証言',skill:'照合',lines:['書庫の扉が開けられたのは18:00。','【入室記録・正確】18:00 書庫に入室：レン','【管理人の記録】17:30 中庭の噴水が止まった','3人のうち、嘘をついているのは1人だけ。','イオ（被告人）「18:00、私は書庫にいなかった」','レン「18:00、私は中庭にいた。イオが書庫に入るのを見た」','ミナ「18:00、私はイオと一緒に玄関にいた」','被告人イオは、18:00にどこにいた？'],answers:['げんかん','玄関'],hints:['正確な記録と食い違う人物を先に探す。','嘘つきは1人だけ。その人以外の証言はすべて正しい。','答え：げんかん。記録ではレンは書庫にいたので、中庭にいたというレンが嘘。ミナの証言からイオは玄関。'],traps:{'しょこ':'嘘つきの証言をそのまま採用した可能性がある。','書庫':'嘘つきの証言をそのまま採用した可能性がある。','なかにわ':'無関係な記録（噴水）か嘘の証言に引きずられた可能性がある。','中庭':'無関係な記録（噴水）か嘘の証言に引きずられた可能性がある。'}},
{id:'d',mark:'■',title:'証拠品の写真',skill:'観察',lines:['【現場写真・事件直後に撮影】','机の上：古い鈴、文字盤、封筒（青）','床の上：割れた眼鏡、銀の鍵','撮影後、現場は封鎖された。翌朝までに、現場から1点だけが持ち出された。','【押収品リスト・翌朝に作成】','現場に残っていた物に、別の部屋から届いた物を加えて記載した。','1 銀の鍵　2 青い封筒　3 割れた眼鏡','4 古い鈴　5 赤い手袋','現場から持ち出された物は？'],answers:['もじばん','文字盤'],hints:['写真とリストは、作られた時刻と範囲が違う。','写真にはあり、リストにはない物を探す。リストにだけある物は別の部屋の物。','答え：もじばん。赤い手袋は別の部屋から届いた物。'],traps:{'あかいてぶくろ':'写真とリストを比べる向きを逆にした可能性がある。','赤い手袋':'写真とリストを比べる向きを逆にした可能性がある。','てぶくろ':'写真とリストを比べる向きを逆にした可能性がある。','手袋':'写真とリストを比べる向きを逆にした可能性がある。'}},
{id:'m',title:'判決文の下書き',skill:'規則発見',stage:'中謎',requires:['a','b','c','d'],lines:['〔 ● 〕₁によれば、事件の時刻、被告人は〔 ▲ 〕₂にいた。','真犯人は〔 ■ 〕₂を持ち去った。','被告人は〔 ◆ 〕₁を犯していない。','この下書きが示す合言葉は？'],answers:['しんじつ','真実'],hints:['空欄の記号は、4つの小謎に付いている記号と同じ。','空欄の右下の小さな数字は、入れた言葉の何文字目かを示す。','答え：しんじつ。しょうこ1文字目・げんかん2文字目・もじばん2文字目・つみ1文字目。'],traps:{'しげもつ':'空欄の右下の小さな数字を読み落とした可能性がある。'}},
{id:'f',title:'扉の盤面',skill:'規則発見',stage:'最終謎',requires:['m'],lines:['扉の銘：「合言葉は扉を開ける鍵にすぎない。鍵を抜けば、判決が残る。」','判決は？'],board:['し','ん','む','■','じ','ざ','い','つ','■'],answers:['むざい','無罪'],hints:['銘の「鍵」は、中謎で得た合言葉のこと。','盤面から、合言葉の文字を取り除く。','答え：むざい。し・ん・じ・つを除き、残りを上から読む。'],traps:{'しんじつ':'扉の銘を読まずに、手元の合言葉をそのまま入れた可能性がある。'}}
];
function defaultMock(){return {status:'idle',elapsed:0,runAt:null,drafts:{},opened:{},openMs:{},openSince:{},attempts:{},solved:{},wrong:{},hints:{},trapHits:{},endReason:null,endedAt:null,memo:''}}
function mockElapsed(m,now){return Math.min(MOCK_LIMIT_MS,m.elapsed+(m.status==='running'&&m.runAt!=null?Math.max(0,now-m.runAt):0))}
function mockRaw(m,now){return m.elapsed+(m.status==='running'&&m.runAt!=null?Math.max(0,now-m.runAt):0)}
function mockAccepts(m,now){return m.status==='running'&&mockRaw(m,now)<MOCK_LIMIT_MS}
function mockUnlocked(m,p){return !(p.requires||[]).some(id=>m.solved[id]==null)}
function closeOpen(m,t){for(const id of Object.keys(m.openSince||{})){m.openMs[id]=(m.openMs[id]||0)+Math.max(0,t-m.openSince[id]);delete m.openSince[id]}}
function judgeMock(p,value,norm){const v=norm(value);if(!v)return {kind:'empty'};if(p.answers.some(x=>norm(x)===v))return {kind:'correct'};for(const k of Object.keys(p.traps||{}))if(norm(k)===v)return {kind:'trap',note:p.traps[k],input:k};return {kind:'wrong'}}
function fmtTime(ms){const s=Math.max(0,Math.floor(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function mockStatus(m,id){if(m.solved[id]!=null)return '解決';if((m.attempts[id]||0)>0||(m.hints[id]||0)>0)return '試行・未解決';if(m.opened[id]!=null)return '閲覧のみ';return '未着手'}
function mockFeedback(m){
const small=mockPuzzles.filter(p=>!p.stage),escaped=m.endReason==='escaped';
const rows=mockPuzzles.map(p=>({id:p.id,title:p.title,skill:p.skill,stage:p.stage||'小謎',mark:p.mark||'',locked:!mockUnlocked(m,p)&&m.opened[p.id]==null,status:mockStatus(m,p.id),solved:m.solved[p.id]!=null,openMs:m.openMs[p.id]||0,attempts:m.attempts[p.id]||0,wrong:m.wrong[p.id]||0,hint:m.hints[p.id]||0}));
const skills={};rows.forEach(r=>{const s=skills[r.skill]||(skills[r.skill]={total:0,tried:0,viewed:0,solved:0,self:0,hint:0,wrong:0});s.total++;if(r.solved||r.attempts||r.hint)s.tried++;else if(r.status==='閲覧のみ')s.viewed++;if(r.solved)s.solved++;if(r.solved&&!r.hint&&!r.wrong)s.self++;s.hint+=r.hint;s.wrong+=r.wrong});
const actions=[],note='（開いていた時間は、ほかの謎と同時に開いていた時間も含む目安）';
rows.forEach(r=>{if(r.openMs>=8*60*1000&&r.attempts>0&&!r.hint&&!r.solved)actions.push({key:'stuck',text:'「'+r.title+'」は解答を試し、合計8分以上開いていたが、ヒントを使わず未解決で終わった'+note+'。行き詰まりを感じたら、5分を目安に仲間へ渡すか別の謎へ移る。'})});
rows.forEach(r=>{const h3=m.hints[r.id+'@3'];if(h3!=null&&m.opened[r.id]!=null&&h3-m.opened[r.id]<2*60*1000)actions.push({key:'early',text:'「'+r.title+'」で、初めて開いてから2分以内に答えのヒントを表示した。次は「気づき」のヒントだけで1分考えてみる。'})});
rows.forEach(r=>{if(r.wrong>=3)actions.push({key:'guess',text:'「'+r.title+'」で誤答が3回以上あった。送信前に「どの資料のどこが根拠か」を一言で言えるか確かめる。'})});
Object.keys(m.trapHits).forEach(id=>{const p=mockPuzzles.find(x=>x.id===id);if(p)actions.push({key:'trap',text:'「'+p.title+'」で、引っかけと同じ答えが入力された。'+m.trapHits[id]})});
const unopened=rows.filter(r=>!r.locked&&r.status==='未着手');if(unopened.length&&!escaped)actions.push({key:'survey',text:'開ける状態だったのに一度も開かなかった謎がある（'+unopened.map(r=>r.title).join('・')+'）。最初の3分で全資料に目を通し、全体像をつかむ。'});
if(small.every(p=>m.solved[p.id]!=null)&&m.solved.m==null&&!escaped)actions.push({key:'meta',text:'小謎はすべて解けたが、中謎が未解決で終わった。説明のない記号や小さな数字は、規則の手がかりと考える。'});
if(!escaped&&small.filter(p=>m.solved[p.id]==null).length>=2)actions.push({key:'parallel',text:'小謎が2つ以上未解決で残った。順不同の謎は並行して進め、1つに時間を使い切らない。'});
if(escaped&&!rows.some(r=>r.hint||r.wrong))actions.push({key:'clean',text:'ヒント・誤答なしで脱出した。次は25分以内を目標にする。'});
const rate=s=>s.self/s.tried;
const weak=Object.entries(skills).filter(([,s])=>s.tried>0&&s.self<s.tried).sort((a,b)=>rate(a[1])-rate(b[1])).map(([k])=>k);
const viewedOnly=Object.entries(skills).filter(([,s])=>s.tried===0&&s.viewed>0).map(([k])=>k);
const untouched=Object.entries(skills).filter(([,s])=>s.tried===0&&s.viewed===0).map(([k])=>k);
return {escaped,used:m.elapsed,rows,skills,weak,viewedOnly,untouched,actions}}
const groups=[['knowledge','k',knowledge.length,'知識'],['puzzles','p',puzzles.length,'謎解き'],['case','c',cases.length,'模擬事件']];
const totalQuestions=groups.reduce((s,x)=>s+x[2],0);
let state={done:{},checks:{},records:{}};const key='fgo-prep-v4';
try{let saved=JSON.parse(localStorage.getItem(key));if(!(saved&&saved.done&&saved.checks&&saved.records))saved=JSON.parse(localStorage.getItem('fgo-prep-v3'));if(saved&&saved.done&&saved.checks&&saved.records)state=saved;
else{const v2=JSON.parse(localStorage.getItem('fgo-prep-v2'));if(v2&&v2.done&&v2.checks&&v2.records){state=v2;for(const id of ['p16','p17']){delete state.done[id];delete state.records[id]}}else{const old=JSON.parse(localStorage.getItem('fgo-prep-v1'));if(old&&old.done&&old.checks){state.checks=old.checks;for(const id of Object.keys(old.done))if(old.done[id]&&id!=='p1'&&groups.some(g=>new RegExp('^'+g[1]+'[0-9]+$').test(id)&&Number(id.slice(1))<[12,13,5][['k','p','c'].indexOf(g[1])])){state.done[id]=true;state.records[id]={legacy:true,attempts:0,wrong:0,hint:false,reveal:false}}}}}}catch(e){}
state.mock=Object.assign(defaultMock(),state.mock&&typeof state.mock==='object'?state.mock:{});if(!Array.isArray(state.mockHistory))state.mockHistory=[];
const $=id=>document.getElementById(id);
const el=(tag,cl,txt)=>{const n=document.createElement(tag);if(cl)n.className=cl;if(txt!==undefined)n.textContent=txt;return n};
function record(id){return state.records[id]??(state.records[id]={attempts:0,wrong:0,hint:false,reveal:false,legacy:false})}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch(e){}}
function recordAttempt(id,correct,reveal=false){if(state.done[id])return;const r=record(id);r.attempts++;if(!correct){r.wrong++;if(reveal)r.reveal=true}}
function useAssistance(id,kind){if(!state.done[id])record(id)[kind]=true}
function reviewResult(id,correct,round){if(!round.review||!state.done[id])return;if(!correct){round.assisted=true;return}if(!round.assisted&&!independentlySolved(id)){const r=record(id);r.reviewOk=true;r.reviewAt=Date.now()}}
function independentlySolved(id){const r=record(id);return !!state.done[id]&&!r.legacy&&!r.hint&&!r.reveal&&r.wrong===0}
function recordLabel(id){const r=record(id);if(state.done[id])return independentlySolved(id)?'✓ 自力正解':(r.legacy?'✓ 旧版記録':'✓ 補助あり正解')+(r.reviewOk?'→復習で自力正解':'');if(r.reveal)return '解説閲覧済';if(r.hint)return 'ヒント使用';return '未クリア'}
function progress(){let counts=groups.map(g=>Array.from({length:g[2]},(_,i)=>g[1]+i).filter(id=>state.done[id]).length),total=counts.reduce((a,b)=>a+b,0),ids=groups.flatMap(g=>Array.from({length:g[2]},(_,i)=>g[1]+i)),self=ids.filter(independentlySolved).length,legacy=ids.filter(id=>state.done[id]&&record(id).legacy).length;$('progressText').textContent=total+' / '+totalQuestions+' 問正解';$('overallBar').style.width=(total/totalQuestions*100)+'%';$('stats').textContent=groups.map((g,i)=>g[3]+' '+counts[i]+' / '+g[2]).join('　');$('detail').textContent='自力 '+self+'問・補助あり '+(total-self-legacy)+'問・旧版 '+legacy+'問';$('rank').textContent=total===totalQuestions?'訓練完了':total>=30?'上級調査員':total>=12?'調査員':'調査開始';renderSkills()}
function updateRecord(id,card){card.querySelector('.qprogress').textContent=recordLabel(id);save();progress()}
function finish(id,card){state.done[id]=true;updateRecord(id,card)}
function heading(parent,seq,title,desc){let h=el('div','section-head');h.append(el('span','eyebrow',seq),el('h2','',title),el('p','',desc));parent.append(h)}
function makeCard(id,i,tag,title){let card=el('article','panel question');card.id=id;card.tabIndex=-1;let top=el('div','qtop');top.append(el('span','label','Q'+String(i+1).padStart(2,'0')+' / '+tag),el('span','qprogress',recordLabel(id)));card.append(top,el('h3','',title));return card}
function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function multiple(parent,data,prefix,start=0){data.forEach((q,idx)=>{const i=start+idx,[category,title,choices,correct,explanation]=q,id=prefix+i,card=makeCard(id,i,category,title),group=el('div','choices'),feedback=el('div','feedback');feedback.hidden=true;feedback.setAttribute('aria-live','polite');const round={assisted:false,review:!!state.done[id]};shuffle(choices.map((choice,j)=>({choice,j}))).forEach(({choice,j})=>{let btn=el('button','choice',choice);btn.addEventListener('click',()=>{reviewResult(id,j===correct,round);recordAttempt(id,j===correct,true);group.querySelectorAll('button').forEach(b=>b.classList.remove('correct','wrong'));btn.classList.add(j===correct?'correct':'wrong');feedback.hidden=false;feedback.className='feedback '+(j===correct?'ok':'bad');feedback.textContent=(j===correct?'正解！ ':'不正解。正答の根拠：')+explanation;if(j===correct)finish(id,card);else updateRecord(id,card)});group.append(btn)});card.append(group,feedback);parent.append(card)})}
function normalize(s){return s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60)).replace(/\s/g,'').replace(/[。、]/g,'').replace(/★/g,'☆').trim()}
const ROTATION_BOARD=['LOSE','CNKA','RBLT','WFDG'];
const ROTATION_WINDOWS=[[0,0],[0,1],[1,0],[1,2]];
function rotateWindows(turns){return ROTATION_WINDOWS.map(([r,c])=>{for(let k=0;k<turns;k++)[r,c]=[c,3-r];return [r,c]})}
function windowText(turns){return rotateWindows(turns).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(([r,c])=>ROTATION_BOARD[r][c]).join('')}
function graphic(card,i){
if(i!==15&&i!==16)return ()=>{};
const id='p'+i;
let grid=el('div','master-grid'+(i===16?' mask-grid':'')),caption=el('p','tool-caption'),controls=el('div','buttons'),reset=el('button','secondary','元に戻す'),action=el('button','secondary',i===15?'折り重ねる':'90度回転'),assist=el('button','secondary','操作ヒントを使う'),folded=false,angle=0;
const letters=[['A','M','L','■','○','■'],['Q','T','A','○','■','■'],['P','R','N','■','■','○']];
if(i===16){const reference=el('div','master-grid mask-grid');ROTATION_BOARD.forEach(row=>[...row].forEach(v=>reference.append(el('span','cell',v))));card.append(el('p','tool-caption','固定文字盤（動かさない）'),reference,el('p','tool-caption','窓付きの板（初期配置と見える文字）'))}
function unlock(){action.disabled=false;reset.disabled=false;assist.hidden=true}
function draw(){grid.replaceChildren();if(i===15){grid.style.gridTemplateColumns='repeat('+(folded?3:6)+',minmax(0,1fr))';letters.forEach(row=>{row.slice(0,folded?3:6).forEach((v,c)=>{const lit=folded&&row[5-c]==='○';grid.append(el('span','cell'+(lit?' hit':folded?' cover':''),folded&&!lit?'■':v))})});caption.textContent=folded?'折り重ねた状態：窓から見える文字だけが表示されます。':'左が文字盤・右が窓付きの紙（○＝窓、■＝遮光）。'}else{let pts=rotateWindows(angle).map(p=>p.join(','));ROTATION_BOARD.forEach((row,r)=>[...row].forEach((v,c)=>{let hit=pts.includes(r+','+c);grid.append(el('span','cell'+(hit?' hit':' cover'),hit?v:'■'))}));caption.textContent='板の角度 '+(angle*90)+'°。明るいマスが窓。'}grid.setAttribute('aria-label',caption.textContent)}
action.disabled=true;reset.disabled=true;
if(state.done[id]||record(id).attempts>0||record(id).hint||record(id).reveal)unlock();
assist.addEventListener('click',()=>{if(card.round)card.round.assisted=true;if(confirm('先に操作で確かめますか？ ヒント使用として記録されます。')){useAssistance(id,'hint');updateRecord(id,card);unlock()}});
action.addEventListener('click',()=>{if(card.round)card.round.assisted=true;if(i===15)folded=!folded;else angle=(angle+1)%4;draw()});reset.addEventListener('click',()=>{angle=0;folded=false;draw()});controls.append(action,reset,assist);card.append(grid,caption,el('p','tool-caption','まず頭の中で予想して解答を判定しよう。その後、操作して確認できる。先に操作したい場合は操作ヒントを使える。'),controls);draw();return unlock;
}
function renderPuzzles(){let parent=$('puzzles');heading(parent,'03 / PUZZLE LAB','謎解き訓練','基礎13問・連鎖謎5問・規則発見8問。通常学習の記録に入ります。');let filter=el('div','filter');for(let v of ['すべて','初級','中級','上級']){let b=el('button','secondary'+(v==='すべて'?' selected':''),v);b.dataset.levelFilter=v;b.setAttribute('aria-pressed',String(v==='すべて'));b.addEventListener('click',()=>setFilter(v));filter.append(b)}parent.append(filter);
puzzles.forEach((q,i)=>{let [level,category,title,prompt,answers,hint,explanation]=q,id='p'+i,card=makeCard(id,i,level+' · '+category,title);card.dataset.level=level;card.round={assisted:false,review:!!state.done[id]};if(i===13){const brief=el('div','panel meta-brief');brief.dataset.meta='true';brief.append(el('h3','','連鎖謎：四つの札'),el('p','','A〜Dは別々に解ける。仲間と分担して、最後に4つの合言葉を共有しよう。紙の折り重ねと窓の回転は操作ボタンで試せる。'));parent.append(brief)}if(i===18){const brief=el('div','panel meta-brief');brief.dataset.meta='rule';brief.append(el('h3','','規則発見：例から規則を見抜く'),el('p','','手順は書かれていません。例を見比べて、左右で何が変わったかを自分で言葉にしてから答えよう。ヒントは「気づき」→「方針」→「答え」の順に開けます。'));parent.append(brief)}card.append(el('p','prompt',prompt));const unlockGraphic=graphic(card,i);
let form=el('form','answer-row'),input=el('input');input.type='text';input.placeholder='答えを入力';input.setAttribute('aria-label','Q'+(i+1)+'の答え');input.autocomplete='off';input.setAttribute('autocapitalize','none');input.setAttribute('autocorrect','off');input.spellcheck=false;input.setAttribute('enterkeyhint','done');let submit=el('button','primary','判定');submit.type='submit';form.append(input,submit);let buttons=el('div','buttons'),h=el('button','secondary','ヒント'),a=el('button','secondary','解説を見る'),feedback=el('div','feedback');feedback.hidden=true;feedback.setAttribute('aria-live','polite');
function show(message,kind=''){feedback.hidden=false;feedback.className='feedback '+kind;feedback.textContent=message}
form.addEventListener('submit',e=>{e.preventDefault();if(i===17&&!Array.from({length:4},(_,j)=>state.done['p'+(j+13)]).every(Boolean)){show('先に4枚の札A〜Dを正解してください。','bad');return}if(!normalize(input.value)){show('答えを入力してください。','bad');return}const correct=answers.some(x=>normalize(x)===normalize(input.value));reviewResult(id,correct,round);recordAttempt(id,correct);unlockGraphic();if(correct){if(i===17&&!Array.from({length:4},(_,j)=>independentlySolved('p'+(j+13))).every(Boolean))useAssistance(id,'hint');show('正解！ '+explanation,'ok');finish(id,card)}else{show('まだ違うようです。ヒントを使うか、条件を見直そう。','bad');updateRecord(id,card)}});
const round=card.round;let hintStep=0;const hintList=Array.isArray(hint)?hint:[hint];if(hintList.length>1)h.textContent='ヒント1（気づき）';h.addEventListener('click',()=>{round.assisted=true;useAssistance(id,'hint');updateRecord(id,card);const n=Math.min(hintStep,hintList.length-1);show((hintList.length>1?'ヒント'+(n+1)+'：':'ヒント：')+hintList[n]);if(hintStep<hintList.length-1){hintStep++;h.textContent='ヒント'+(hintStep+1)+'（方針）'}});a.addEventListener('click',()=>{round.assisted=true;if(state.done[id]||confirm('答えと解説を表示しますか？ この問題は補助ありの記録になります。')){useAssistance(id,'reveal');unlockGraphic();updateRecord(id,card);show('答え：'+answers[0]+'。 '+explanation)}});buttons.append(h,a);card.append(form,buttons,feedback);parent.append(card)})}
function setFilter(v){$('puzzles').querySelectorAll('[data-level-filter]').forEach(b=>{let selected=b.dataset.levelFilter===v;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected))});$('puzzles').querySelectorAll('.question').forEach(c=>c.hidden=v!=='すべて'&&c.dataset.level!==v);$('puzzles').querySelectorAll('[data-meta="true"]').forEach(b=>b.hidden=v!=='すべて'&&v!=='上級')}
const k=$('knowledge');heading(k,'02 / KNOWLEDGE','FGO・原典知識復習','公式あらすじ、関連人物、文学、推理の基本。全12問。');multiple(k,knowledge,'k');renderPuzzles();
const c=$('case');heading(c,'04 / MOCK TRIAL','模擬事件：三つの誤った報告','本番と無関係な独自の架空ケース。複数の事件を照合し、11問に答えよう。');
function dossier(title,desc,lines){let box=el('article','panel case-file');box.append(el('span','label','架空の記録資料'),el('h3','',title),el('p','',desc),el('p','prompt',lines));c.append(box)}
dossier('事件A：封印箱の消失','18:05、資料庫の封印箱から宝石が消失。イオに容疑がかかっている。箱は銀色の鍵でのみ開く。所在記録は正確で、人物は同時に2か所にいられないものとする。','【18:05の所在記録A】\nイオ：閲覧室／レン：資料庫／ミナ：受付\n\n【証言】\nイオ「18:05は閲覧室にいた」\nレンの報告A「18:05にイオを資料庫で見た」\nミナ「18:05は受付にいた」\n\n【物証】鍵の使用者は未確認、箱に破壊痕なし。');
multiple(c,cases.slice(0,5),'c');
dossier('事件B：文書の消失','18:20、保管室の契約書が消失。ルカに容疑。','【18:20の所在記録B】\nルカ：中庭／レン：保管室／ミナ：受付\nレンの報告「18:20にルカを保管室で見た」\n文書は青色の封筒に入っていた。');
dossier('事件C：記録の改ざん','18:40、記録室の帳簿が改ざんされた。ノアに容疑。','【18:40の所在記録C】\nノア：食堂／レン：記録室／ミナ：受付\nレンの報告「18:40にノアを記録室で見た」\n\n【追加監査記録】\n報告A・B・Cの送信はすべてレン本人が認証して実行し、内容は上記の現場目撃報告と一致する。送信内容の改変はない。\n※所在記録A〜Cは独立して検証済みで正確。');
multiple(c,cases.slice(5),'c',5);
let checks=$('checks');checkItems.forEach((item,i)=>{let label=el('label','check'),box=el('input');box.type='checkbox';box.checked=!!state.checks[i];box.addEventListener('change',()=>{state.checks[i]=box.checked;save()});label.append(box,el('span','',item));checks.append(label)});
let detail=el('p','record-detail');detail.id='detail';$('stats').after(detail);
function renderSkills(){const box=$('skills');if(!box)return;const ids=groups.flatMap(g=>Array.from({length:g[2]},(_,i)=>g[1]+i)),info=id=>({done:!!state.done[id],self:independentlySolved(id),reviewOk:!!(state.records[id]&&state.records[id].reviewOk)}),agg={};ids.forEach(id=>{const k=skillOf(id),a=agg[k]||(agg[k]={total:0,done:0,self:0,review:0});a.total++;const x=info(id);if(x.done)a.done++;if(x.self)a.self++;else if(x.done&&x.reviewOk)a.review++});const list=box.querySelector('.skill-list');list.replaceChildren();Object.entries(agg).sort((x,y)=>(x[1].self+x[1].review)/x[1].total-(y[1].self+y[1].review)/y[1].total).forEach(([k,a])=>{const row=el('div','skill-row');row.append(el('span','',k),el('span','','初回自力 '+a.self+(a.review?'＋復習 '+a.review:'')+'／正解 '+a.done+'／全 '+a.total));list.append(row)});const pick=pickNext(ids,info),next=box.querySelector('.skill-next');if(pick){next.textContent='次の一手：「'+pick.skill+'」の'+(pick.kind==='new'?'未正解の問題から':'補助あり・旧版の問題を自力で解き直す');next.dataset.target=pick.id}else{next.textContent='すべての問題を自力で正解済み（復習を含む）。模擬脱出で時間内の解答を練習しよう。';next.dataset.target=''}}
(function(){const panel=document.querySelector('.progress-panel'),box=el('details','skills');box.id='skills';const next=el('button','minor skill-next');next.type='button';next.addEventListener('click',()=>{const id=next.dataset.target;if(!id)return;const pane={k:'knowledge',p:'puzzles',c:'case'}[id[0]];if(pane==='puzzles')setFilter('すべて');tab(pane,false);const card=$(id);if(card){card.focus({preventScroll:true});card.scrollIntoView({behavior:'smooth',block:'start'})}});box.append(el('summary','','型別の記録と次の一手'),el('div','skill-list'),next);panel.append(box)})();
const M=$('mock');let mockTimer=null,announced={};const mockOpenIds=new Set();
function mockActive(){return !M.hidden&&document.visibilityState!=='hidden'}
function syncMockOpen(){const m=state.mock;if(m.status!=='running')return;const t=mockNow();if(mockActive()){M.querySelectorAll('details.mock-item[open]').forEach(d=>{const id=d.id.slice(5);if(m.openSince[id]==null)m.openSince[id]=t})}else closeOpen(m,t);mockSave()}
document.addEventListener('visibilitychange',syncMockOpen);
function mockSave(){save()}
function mockNow(){return mockElapsed(state.mock,Date.now())}
function announce(text){const live=$('mock-live');if(live)live.textContent=text}
function finishMock(reason){const m=state.mock;if(m.status==='finished')return;const t=mockNow();closeOpen(m,t);m.elapsed=t;m.runAt=null;m.status='finished';m.endReason=reason;m.endedAt=t;const fb=mockFeedback(m);state.mockHistory.unshift({at:new Date().toISOString(),escaped:fb.escaped,used:t,hints:Object.keys(m.hints).filter(k=>!k.includes('@')).reduce((s,k)=>s+m.hints[k],0),wrong:Object.values(m.wrong).reduce((s,x)=>s+x,0)});state.mockHistory=state.mockHistory.slice(0,10);mockSave();renderMock({focus:'result'})}
function tickMock(){const m=state.mock;if(m.status!=='running')return;const raw=mockRaw(m,Date.now());if(raw>=MOCK_LIMIT_MS){finishMock('timeup');return}const left=MOCK_LIMIT_MS-raw,out=M.querySelector('.timer-left');if(out)out.textContent=fmtTime(left);for(const [k,label] of [[5,'残り5分'],[1,'残り1分']])if(left<=k*60000&&!announced[k]){announced[k]=true;announce(label)}}
function mockSheet(cells,cls,label){const g=el('div','master-grid mock-sheet '+(cls||''));g.style.gridTemplateColumns='repeat(3,minmax(0,1fr))';g.setAttribute('role','img');g.setAttribute('aria-label',label+'：'+cells.join(' '));cells.forEach(v=>g.append(el('span','cell',v)));return g}
function renderMock(opt={}){
clearInterval(mockTimer);const m=state.mock;if(!m.drafts)m.drafts={};if((m.status==='running'||m.status==='paused')&&mockRaw(m,Date.now())>=MOCK_LIMIT_MS){finishMock('timeup');return}M.querySelectorAll('.mock-item input').forEach(x=>{if(x.value)m.drafts[x.dataset.pid]=x.value});const openIds=[...mockOpenIds],drafts=m.drafts;const active=document.activeElement&&M.contains(document.activeElement)?document.activeElement.dataset.focusKey:null;
if(m.status==='running')closeOpen(m,mockNow());
M.replaceChildren();const live=el('p','visually-hidden');live.id='mock-live';live.setAttribute('aria-live','polite');M.append(live);
heading(M,'06 / MOCK ESCAPE','模擬脱出：無間書庫の弁護記録','本番形式の30分訓練。通常学習とは別に記録します。');
if(m.status==='idle'){const brief=el('article','panel case-file');brief.append(el('h3','','挑戦の前に'),el('p','','被告人イオの無実を示す資料が、書庫のどこかに散らばっている。4つの小謎（順不同）を解くと中謎が、中謎を解くと最終謎が開く。最終謎で判決の言葉を答えれば脱出成功。'),el('p','','解き方の手順は書かれていません。資料を見比べて規則に自分で気づくことが訓練の中心です。ヒントは「気づき」「方針」「答え」の3段階で、使った段階は講評に反映されます。'),el('p','note','制限時間は30分。一時停止中は資料が隠れます。ページを閉じても時間は進みます。終了後に、取り組んだ謎の記録から苦手分野と改善すべき行動を表示します。本番の内容とは無関係な完全オリジナルの架空事件です。'));const start=el('button','primary','30分の模擬脱出を始める');start.dataset.focusKey='start';start.addEventListener('click',()=>{Object.assign(m,defaultMock(),{status:'running',runAt:Date.now()});announced={};mockOpenIds.clear();mockSave();renderMock({focus:'timer'})});brief.append(start);M.append(brief);renderHistory();restoreFocus(opt.focus||active);return}
if(m.status==='finished'){renderFeedback();restoreFocus(opt.focus||active);return}
const bar=el('div','panel mock-bar'),left=el('strong','timer-left',fmtTime(MOCK_LIMIT_MS-mockRaw(m,Date.now()))),pause=el('button','secondary',m.status==='paused'?'再開する':'一時停止'),quit=el('button','secondary','終了して講評を見る');left.tabIndex=-1;left.dataset.focusKey='timer';left.setAttribute('aria-label','残り時間');pause.dataset.focusKey='pause';quit.dataset.focusKey='quit';bar.append(el('span','','残り時間'),left,pause,quit);M.append(bar);
pause.addEventListener('click',()=>{if(m.status==='running'&&!mockAccepts(m,Date.now())){finishMock('timeup');return}if(m.status==='running'){const t=mockNow();closeOpen(m,t);m.elapsed=t;m.runAt=null;m.status='paused'}else{m.status='running';m.runAt=Date.now()}mockSave();renderMock({focus:'pause'})});
quit.addEventListener('click',()=>{if(confirm('ここで終了して講評を見ますか？'))finishMock('quit')});
if(m.status==='paused'){M.append(el('p','note','一時停止中。資料は隠れています。'));restoreFocus(opt.focus||active);return}
const solvedSmall=mockPuzzles.filter(p=>!p.stage&&m.solved[p.id]!=null);M.append(el('p','note mock-hand','手元の答え：'+(solvedSmall.length?solvedSmall.map(p=>p.mark+' '+p.answers[0]).join('　'):'まだありません')));
mockPuzzles.forEach(p=>{if(!mockUnlocked(m,p)){const lock=el('div','panel mock-locked');lock.id='mock-'+p.id;lock.append(el('p','',p.stage+'　'+p.title+'（'+(p.id==='m'?'小謎4つをすべて解くと開きます':'中謎を解くと開きます')+'）'));M.append(lock);return}
const d=el('details','panel mock-item'+(m.solved[p.id]!=null?' solved':''));d.id='mock-'+p.id;if(openIds.includes(d.id)||opt.open===p.id)d.open=true;const sum=el('summary','',(p.stage||'小謎')+(p.mark?' '+p.mark:'')+'　'+p.title+(m.solved[p.id]!=null?'　✓ 解決':''));sum.dataset.focusKey='sum-'+p.id;d.append(sum);
d.addEventListener('toggle',()=>{const t=mockNow();if(d.open){mockOpenIds.add(d.id);if(m.opened[p.id]==null)m.opened[p.id]=t;if(m.status==='running'&&mockActive()&&m.openSince[p.id]==null)m.openSince[p.id]=t}else{mockOpenIds.delete(d.id);if(m.openSince[p.id]!=null){m.openMs[p.id]=(m.openMs[p.id]||0)+Math.max(0,t-m.openSince[p.id]);delete m.openSince[p.id]}}mockSave()});
const body=el('div','mock-body');p.lines.forEach(line=>body.append(el('p','mock-line',line)));
if(p.sheets){const wrap=el('div','sheet-pair');wrap.append(mockSheet(p.sheets[0],'holes','1枚目の紙'),mockSheet(p.sheets[1],'','2枚目の紙'));body.append(wrap)}
if(p.board)body.append(mockSheet(p.board,'board','扉の盤面'));
d.append(body);
if(m.solved[p.id]==null){const form=el('form','answer-row'),input=el('input'),btn=el('button','primary','判定');input.type='text';input.placeholder='答えを入力';input.setAttribute('aria-label',p.title+'の答え');input.autocomplete='off';input.setAttribute('autocapitalize','none');input.setAttribute('autocorrect','off');input.spellcheck=false;input.setAttribute('enterkeyhint','done');input.dataset.pid=p.id;input.dataset.focusKey='in-'+p.id;if(drafts[p.id])input.value=drafts[p.id];input.addEventListener('input',()=>{if(input.value)m.drafts[p.id]=input.value;else delete m.drafts[p.id];mockSave()});btn.type='submit';form.append(input,btn);const fb=el('div','feedback');fb.hidden=true;fb.setAttribute('aria-live','polite');const hb=el('div','buttons'),lv=m.hints[p.id]||0,hint=el('button','secondary',lv>=3?'ヒントはすべて使用済み':['ヒント1（気づき）','ヒント2（方針）','ヒント3（答え）'][lv]);hint.type='button';hint.dataset.focusKey='hint-'+p.id;hint.disabled=lv>=3;hb.append(hint);
const shown=el('div','hint-log');for(let i=0;i<lv;i++)shown.append(el('p','note','ヒント'+(i+1)+'：'+p.hints[i]));
form.addEventListener('submit',e=>{e.preventDefault();if(!mockAccepts(m,Date.now())){finishMock('timeup');return}if(!mockUnlocked(m,p))return;const r=judgeMock(p,input.value,normalize);if(r.kind==='empty'){fb.hidden=false;fb.className='feedback bad';fb.textContent='答えを入力してください。';return}const t=mockNow();m.attempts[p.id]=(m.attempts[p.id]||0)+1;if(r.kind==='correct'){m.solved[p.id]=t;delete m.drafts[p.id];if(m.opened[p.id]==null)m.opened[p.id]=t;mockSave();if(p.id==='f'){finishMock('escaped');return}const nextLocked=mockPuzzles.find(x=>x.requires&&x.requires.includes(p.id)&&mockUnlocked(m,x));renderMock({focus:nextLocked?'sum-'+nextLocked.id:'sum-'+p.id});if(nextLocked)announce(nextLocked.stage+'「'+nextLocked.title+'」が開きました');return}m.wrong[p.id]=(m.wrong[p.id]||0)+1;if(r.kind==='trap')m.trapHits[p.id]=r.note;mockSave();fb.hidden=false;fb.className='feedback bad';fb.textContent='違うようです。資料をもう一度見比べよう。'});
hint.addEventListener('click',()=>{if(!mockAccepts(m,Date.now())){finishMock('timeup');return}const n=(m.hints[p.id]||0);if(n>=3)return;if(n===2&&!confirm('答えのヒントを表示しますか？'))return;m.hints[p.id]=n+1;if(n+1===3)m.hints[p.id+'@3']=mockNow();mockSave();shown.append(el('p','note','ヒント'+(n+1)+'：'+p.hints[n]));hint.textContent=n+1>=3?'ヒントはすべて使用済み':['ヒント1（気づき）','ヒント2（方針）','ヒント3（答え）'][n+1];hint.disabled=n+1>=3;if(hint.disabled)input.focus()});
d.append(form,hb,shown,fb)}else d.append(el('p','feedback ok','解決：'+p.answers[0]));
M.append(d)});
const memo=el('details','panel mock-memo'),ta=el('textarea');memo.id='mock-memo';if(openIds.includes(memo.id))memo.open=true;memo.addEventListener('toggle',()=>{if(memo.open)mockOpenIds.add(memo.id);else mockOpenIds.delete(memo.id)});memo.append(el('summary','','共有メモ（この端末にだけ保存）'),el('p','note','「答え」「根拠」「まだ使っていない情報」を書き出す。'),ta);ta.value=m.memo||'';ta.rows=5;ta.setAttribute('aria-label','共有メモ');ta.addEventListener('input',()=>{m.memo=ta.value;mockSave()});M.append(memo);
mockSave();mockTimer=setInterval(tickMock,1000);tickMock();restoreFocus(opt.focus||active)}
function restoreFocus(key){if(!key)return;const t=M.querySelector('[data-focus-key="'+key+'"]');if(t)t.focus({preventScroll:false})}
function renderFeedback(){const m=state.mock,fb=mockFeedback(m);const head=el('article','panel case-file');const h=el('h3','',fb.escaped?'脱出成功':m.endReason==='timeup'?'時間切れ':'途中で終了');h.tabIndex=-1;h.dataset.focusKey='result';head.append(h,el('p','','使用時間 '+fmtTime(fb.used)+' ／ 30:00'));M.append(head);
const t=el('div','panel');t.append(el('h3','','謎ごとの記録'),el('p','note','開いていた時間は、ほかの謎と同時に開いていた時間も含む目安です。実際に考えていた時間とは一致しません。'));const table=el('table','mock-table'),hr=el('tr');['謎','状態','開いていた時間','解答','ヒント'].forEach(x=>{const th=el('th','',x);th.scope='col';hr.append(th)});table.append(hr);fb.rows.forEach(r=>{const tr=el('tr');[(r.mark||r.stage)+' '+r.title,r.locked?'未開放':r.status,r.openMs?fmtTime(r.openMs):'—',r.attempts?r.attempts+'回（誤'+r.wrong+'）':'—',String(r.hint)].forEach(x=>tr.append(el('td','',x)));table.append(tr)});t.append(table);M.append(t);
const w=el('div','panel');w.append(el('h3','','苦手分野'));w.append(el('p','',fb.weak.length?fb.weak.join('・')+'（解答やヒントを試したが、自力では解けなかった型）':'解答を試した型の中に、自力で解けなかった型はありませんでした。'));if(fb.viewedOnly.length)w.append(el('p','','閲覧のみ：'+fb.viewedOnly.join('・')+'（開いたが解答を試していない型。苦手かどうかは判定しない）'));if(fb.untouched.length)w.append(el('p','','未着手：'+fb.untouched.join('・')+'（開かなかった、または開放前に終了した型）'));Object.entries(fb.skills).forEach(([k,s])=>w.append(el('p','note',k+'：解決 '+s.solved+'/'+s.total+'、自力 '+s.self+'、ヒント '+s.hint+'、誤答 '+s.wrong)));M.append(w);
const a=el('div','panel');a.append(el('h3','','改善すべき行動'));if(fb.actions.length){const ol=el('ol');fb.actions.forEach(x=>ol.append(el('li','',x.text)));a.append(ol)}else a.append(el('p','','記録から特に指摘できる行動はありませんでした。'));const w0=fb.weak[0];a.append(el('p','note','通常学習で補強するなら：'+(w0==='規則発見'?'謎解きタブの「規則発見」8問。':w0==='図形'?'連鎖謎C・Dの図形問題。':w0==='照合'?'模擬事件タブの3事件。':w0==='観察'?'謎解きタブの観察問題と模擬事件。':'苦手な型が判定できなかったため、未着手・閲覧のみの型から解き直す。')));M.append(a);
const again=el('button','primary','もう一度挑戦する（記録を新しく始める）');again.dataset.focusKey='again';again.addEventListener('click',()=>{if(confirm('今回の講評を閉じて、新しく挑戦しますか？ 過去の結果は履歴に残ります。')){state.mock=defaultMock();mockSave();renderMock({focus:'start'})}});M.append(again);renderHistory()}
function renderHistory(){if(!state.mockHistory.length)return;const h=el('div','panel');h.append(el('h3','','これまでの挑戦'));state.mockHistory.forEach(x=>h.append(el('p','note',new Date(x.at).toLocaleString('ja-JP',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})+'　'+(x.escaped?'脱出':'未脱出')+'　'+fmtTime(x.used)+'　ヒント'+x.hints+'　誤答'+x.wrong)));h.append(el('p','note','同じ問題での再挑戦は、記憶で解ける分だけ点が甘くなります。初回の結果を基準にしてください。'));const clear=el('button','minor','模擬脱出の記録と履歴を消去');clear.addEventListener('click',()=>{if(confirm('模擬脱出の記録と履歴だけを消去します。通常学習の記録とチェックリストは残ります。よろしいですか？')){state.mock=defaultMock();state.mockHistory=[];mockSave();renderMock({focus:'start'})}});h.append(clear);M.append(h)}
addEventListener('pagehide',()=>{const m=state.mock;if(m.status==='running'){closeOpen(m,mockNow());mockSave()}});
renderMock();
const tabs=[...document.querySelectorAll('.tabs button')];tabs.forEach(b=>{b.id='tab-'+b.dataset.tab;b.setAttribute('role','tab');b.setAttribute('aria-controls',b.dataset.tab);let panel=$(b.dataset.tab);panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',b.id);panel.tabIndex=0;b.addEventListener('click',()=>tab(b.dataset.tab));b.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();let i=tabs.indexOf(b),next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowLeft'?-1:1)+tabs.length)%tabs.length;tab(tabs[next].dataset.tab,false);tabs[next].focus()})});
function tab(id,scroll=true){document.querySelectorAll('.pane').forEach(p=>p.hidden=p.id!==id);syncMockOpen();tabs.forEach(b=>{let active=b.dataset.tab===id;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1});if(scroll)document.querySelector('.tabs').scrollIntoView({behavior:'smooth',block:'start'})}
document.querySelectorAll('.jump').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.target)));
$('resume').addEventListener('click',()=>{let next=groups.find(g=>Array.from({length:g[2]},(_,i)=>!state.done[g[1]+i]).some(Boolean));if(next){if(next[0]==='puzzles')setFilter('すべて');tab(next[0],false);let i=Array.from({length:next[2]},(_,j)=>j).find(j=>!state.done[next[1]+j]),card=$(next[1]+i);card.focus({preventScroll:true});card.scrollIntoView({behavior:'smooth',block:'start'})}else tab('checklist')});
document.querySelector('a[href="#briefing"]').addEventListener('click',e=>{e.preventDefault();tab('briefing')});$('reset').addEventListener('click',()=>{if(confirm('通常学習（知識・謎解き・模擬事件）とチェックリストの記録をリセットしますか？ 模擬脱出の記録と履歴は残ります。')){state={done:{},checks:{},records:{},mock:state.mock,mockHistory:state.mockHistory};save();try{localStorage.removeItem('fgo-prep-v1');localStorage.removeItem('fgo-prep-v2');localStorage.removeItem('fgo-prep-v3')}catch(e){}location.reload()}});tab('briefing',false);save();progress();
