#!/usr/bin/env python3
"""Génère le site Freiz (pages statiques) à la racine du dépôt : python3 tools/build.py"""
import html, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent

PRODUCTS = [
 dict(id="fraise", name="Fraise", full="Fraise Énergies", c="#e3262f", d="#5a1d14", img="fraise.png",
      tag="La gourmande", desc="Le goût franc de la fraise bien mûre, onctueux et frais. La saveur préférée pour attaquer l'entraînement avec le sourire.",
      moment="Avant l'effort", pts=["Goût fraise intense","Texture lisse, facile à avaler","Se savoure même bien frais"]),
 dict(id="speculos", name="Spéculos", full="Spéculos Énergies", c="#f8c01c", d="#6e3516", img="speculos.png",
      tag="La biscuitée", desc="L'esprit du biscuit croustillant et caramélisé, en version compote. Le plaisir régressif qui donne des ailes.",
      moment="Pendant l'effort", pts=["Notes de biscuit caramélisé","Gourmande sans sucres ajoutés","Parfaite pour la pause goûter"]),
 dict(id="pomme", name="Pomme", full="Pomme Énergies", c="#79c142", d="#1d4a22", img="pomme.png",
      tag="La classique", desc="La pomme croquante et acidulée, le grand classique de la compote, version boostée. Simple, fraîche, efficace.",
      moment="Toute la journée", pts=["Fraîcheur acidulée","Le goût de la vraie compote","Idéale pour toute la famille"]),
 dict(id="caramel", name="Caramel au beurre salé", short="Caramel", full="Caramel au beurre salé Énergies", c="#ee961c", d="#582c14", img="caramel.png",
      tag="La régressive", desc="Le caramel au beurre salé fondant, avec sa petite pointe de sel. Une douceur addictive qui n'oublie pas l'énergie.",
      moment="Après l'effort", pts=["Caramel fondant, pointe de sel","Réconfortante et gourmande","Le bon réflexe de récupération"]),
 dict(id="miel", name="Miel", full="Miel Énergies", c="#f2a91d", d="#69380f", img="miel.png",
      tag="La solaire", desc="La douceur dorée du miel dans une compote lisse et réconfortante. Une énergie naturelle qui se savoure.",
      moment="Au réveil", pts=["Douceur dorée du miel","Réveil tout en douceur","Une énergie qui dure"]),
]
for p in PRODUCTS: p.setdefault("short", p["name"])

NAV = [("index.html","Accueil"),("gamme.html","La gamme"),("energie.html","L'énergie"),("histoire.html","Notre histoire"),("ou-trouver.html","Où trouver")]
BOLT = '<svg class="ic" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>'

def head(title, desc, active, c="#e3262f", d="#5a1d14", body_cls=""):
    nav = "".join(f'<a href="{h}"{" class=on" if h==active else ""}>{t}</a>' for h,t in NAV)
    return f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:image" content="assets/fraise.png">
<meta name="theme-color" content="{c}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Lilita+One&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
</head>
<body class="{body_cls}" style="--c:{c};--d:{d}">
<a class="skip" href="#main">Aller au contenu</a>
<header class="nav" id="nav">
  <a href="index.html" class="logo" aria-label="Freiz, accueil">FR<span>=</span>IZ</a>
  <nav id="menu" aria-label="Navigation principale">{nav}</nav>
  <a href="ou-trouver.html" class="btn btn-sm nav-cta">Commander</a>
  <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>
</header>
<main id="main">
'''

def foot():
    prods = "".join(f'<li><a href="produit-{p["id"]}.html">{p["name"]}</a></li>' for p in PRODUCTS)
    return f'''</main>
<footer class="footer">
  <div class="wrap foot-grid">
    <div>
      <a href="index.html" class="logo big">FR<span>=</span>IZ</a>
      <p class="foot-claim">Deviens plus fort.<br>Des compotes énergisantes, sans sucres ajoutés.</p>
      <div class="social">
        <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>
        <a href="#" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2 4.2 5 4.5"/></svg></a>
        <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.5 5 2.5-5 2.5z"/></svg></a>
      </div>
    </div>
    <div><h4>La gamme</h4><ul>{prods}</ul></div>
    <div><h4>Freiz</h4><ul>
      <li><a href="energie.html">L'énergie</a></li><li><a href="histoire.html">Notre histoire</a></li>
      <li><a href="ou-trouver.html">Où trouver</a></li><li><a href="contact.html">Contact</a></li><li><a href="energie.html#faq">FAQ</a></li></ul></div>
    <div><h4>Reste dans la course</h4>
      <form class="news" data-newsletter><label class="sr" for="nl-mail">Ton e-mail</label>
        <input id="nl-mail" type="email" required placeholder="ton@email.fr"><button class="btn btn-sm">OK</button>
        <p class="form-msg" role="status"></p></form>
      <p class="small">Nouveautés, bons plans et défis. Pas de spam, promis.</p></div>
  </div>
  <div class="wrap legal"><span>© 2026 Freiz. Tous droits réservés.</span><a href="mentions-legales.html">Mentions légales</a><span>À consommer dans le cadre d'une alimentation variée et équilibrée.</span></div>
</footer>
<script src="js/main.js"></script>
</body>
</html>
'''

def card(p):
    return f'''<a class="card reveal" href="produit-{p["id"]}.html" style="--c:{p["c"]};--d:{p["d"]}">
  <span class="card-tag">{p["tag"]}</span>
  <img src="assets/{p["img"]}" alt="Poche Freiz {p["full"]}" loading="lazy">
  <h3>{p["name"]}</h3><span class="card-go">Découvrir <b>→</b></span></a>'''

def newsletter():
    return '''<section class="band news-band"><div class="wrap news-in reveal">
  <h2>Rejoins la team Freiz</h2><p>Reçois en avant-première nos nouvelles saveurs, nos défis sportifs et des surprises.</p>
  <form class="news big" data-newsletter><label class="sr" for="nl2">Ton e-mail</label>
  <input id="nl2" type="email" required placeholder="ton@email.fr"><button class="btn">Je m'inscris</button><p class="form-msg" role="status"></p></form></div></section>'''

pages = {}

# ---------- ACCUEIL ----------
p0 = PRODUCTS[0]
slides = "".join(f'''<div class="slide{" on" if i==0 else ""}" data-c="{p["c"]}" data-d="{p["d"]}" data-name="{p["full"]}" data-href="produit-{p["id"]}.html" data-desc="{html.escape(p["desc"])}">
  <img src="assets/{p["img"]}" alt="Poche Freiz {p["full"]}"></div>''' for i,p in enumerate(PRODUCTS))
dots = "".join(f'<button class="dot{" on" if i==0 else ""}" data-i="{i}" aria-label="{p["name"]}" style="--c:{p["c"]}"></button>' for i,p in enumerate(PRODUCTS))
mq = "".join('<span>Sans sucres ajoutés</span><i>⚡</i><span>Énergie longue durée</span><i>⚡</i><span>Goût compote</span><i>⚡</i><span>Pratique en poche</span><i>⚡</i>' for _ in range(4))
FLAV_JSON = html.escape(__import__("json").dumps([dict(id=q["id"], name=q["full"], tag=q["tag"], c=q["c"], d=q["d"], img="assets/" + q["img"]) for q in PRODUCTS], ensure_ascii=False), quote=True)
GRAD_STR = ",".join(q["c"] for q in PRODUCTS)
TICKS_STR = "".join(f'<b style="left:{(k + .5) / len(PRODUCTS) * 100:.1f}%"></b>' for k in range(len(PRODUCTS)))
home = head("Freiz – Compotes énergisantes sans sucres ajoutés", "Freiz : des compotes énergisantes en poche, sans sucres ajoutés. Fraise, Spéculos, Pomme, Caramel au beurre salé, Miel. Deviens plus fort !", "index.html", p0["c"], p0["d"], "home")
home += f'''
<section class="hero" id="hero" aria-roledescription="carrousel" aria-label="Les saveurs Freiz">
  <div class="glow" id="glow"></div>
  <h1 class="hero-title">Deviens plus fort</h1>
  <div class="ribbon" id="ribbon" data-flavors='{FLAV_JSON}' tabindex="0" aria-label="Fais défiler les saveurs avec les flèches du clavier"></div>
  <div class="hero-bottom">
    <p class="hero-tag" id="hero-tag">{p0["tag"]}</p>
    <h2 class="hero-name" id="hero-name" aria-live="polite">{p0["full"]}</h2>
    <div class="scrub" id="scrub">
      <button class="arrow prev" id="prev" aria-label="Saveur précédente">←</button>
      <div class="track-bar" id="bar" style="background:linear-gradient(90deg,{GRAD_STR})"><i class="knob" id="knob"></i>{TICKS_STR}</div>
      <button class="arrow next" id="next" aria-label="Saveur suivante">→</button>
    </div>
    <a id="hero-link" href="produit-fraise.html" class="btn">Découvrir Fraise</a>
  </div>
</section>

<div class="marquee" aria-hidden="true"><div class="track">{mq}</div></div>

<section class="section manifesto"><div class="wrap narrow">
  <p class="reveal big-text">Fini les boissons qui te boostent dix minutes avant de te laisser tomber. Freiz, c'est de <em>la vraie compote</em>, pensée pour t'accompagner de l'échauffement jusqu'à la ligne d'arrivée.</p>
</div></section>

<section class="section range"><div class="wrap">
  <div class="sec-head reveal"><p class="eyebrow dark">{BOLT} La gamme</p><h2>5 saveurs, 0 excuse</h2>
  <p>Choisis ta compote selon ton humeur et ton effort. Toutes sont sans sucres ajoutés.</p></div>
  <div class="cards">{"".join(card(p) for p in PRODUCTS)}</div>
</div></section>

<section class="section perks"><div class="wrap">
  <div class="sec-head reveal"><p class="eyebrow dark">{BOLT} Pourquoi Freiz</p><h2>L'énergie, version gourmande</h2></div>
  <div class="perk-grid">
    <article class="perk reveal"><div class="perk-ic">{BOLT}</div><h3>Une énergie qui dure</h3><p>Du carburant à base de fruits pour tenir la distance, sans le coup de barre qui suit.</p></article>
    <article class="perk reveal"><div class="perk-ic"><svg class="ic" viewBox="0 0 24 24"><path d="M5 19C5 9 11 4 20 4c0 10-5 15-15 15zM5 19 13 11"/></svg></div><h3>Sans sucres ajoutés</h3><p>Le goût vient des fruits et des ingrédients, pas d'un sucrage en plus. Une recette simple.</p></article>
    <article class="perk reveal"><div class="perk-ic"><svg class="ic" viewBox="0 0 24 24"><path d="M7 3h10l-1 4H8zM8 7v14h8V7"/></svg></div><h3>Pratique en poche</h3><p>Une poche souple avec bouchon : dans le sac, dans la poche de maillot, ou sur le vélo.</p></article>
    <article class="perk reveal"><div class="perk-ic"><svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01"/></svg></div><h3>Vraiment bon</h3><p>Cinq saveurs gourmandes qu'on a envie de retrouver, pas une corvée de nutrition sportive.</p></article>
  </div></div></section>

<section class="section moments"><div class="wrap">
  <div class="sec-head reveal"><p class="eyebrow">{BOLT} Quand ?</p><h2>À chaque moment sa Freiz</h2></div>
  <div class="steps">
    <div class="step reveal"><b>01</b><h3>Avant</h3><p>Une poche 30 minutes avant de t'élancer pour partir du bon pied.</p></div>
    <div class="step reveal"><b>02</b><h3>Pendant</h3><p>Une gorgée facile à avaler, sans eau ni couverts, même en pleine action.</p></div>
    <div class="step reveal"><b>03</b><h3>Après</h3><p>Un petit plaisir gourmand pour clôturer ta séance en beauté.</p></div>
  </div></div></section>

<section class="runner"><div class="runner-bg" style="background-image:url(assets/runner.webp)"></div><div class="runner-fade"></div>
  <div class="wrap runner-in reveal"><h2>Fais-toi plaisir,<br>va plus loin.</h2><a class="btn" href="gamme.html">Découvrir la gamme</a></div></section>

<section class="section quotes"><div class="wrap">
  <div class="sec-head reveal"><p class="eyebrow dark">{BOLT} Ils en parlent</p><h2>La team Freiz</h2></div>
  <div class="quote-grid">
    <blockquote class="reveal">« Je n'aurais jamais cru manger une compote en plein footing. Et pourtant ça passe tout seul. »<cite>— Julie, coureuse du dimanche</cite></blockquote>
    <blockquote class="reveal">« Le caramel au beurre salé, c'est dangereux. Dans la poche du maillot à chaque sortie. »<cite>— Thomas, cycliste</cite></blockquote>
    <blockquote class="reveal">« Mes enfants adorent la pomme et moi la fraise. Tout le monde est content. »<cite>— Sarah, maman sportive</cite></blockquote>
  </div></div></section>
''' + newsletter() + foot()
pages["index.html"] = home

# ---------- GAMME ----------
g = head("La gamme – Freiz", "Découvre les 5 saveurs Freiz : Fraise, Spéculos, Pomme, Caramel au beurre salé et Miel. Compotes énergisantes sans sucres ajoutés.", "gamme.html")
g += f'''<section class="page-hero"><div class="wrap"><p class="eyebrow">{BOLT} La gamme</p><h1>Choisis ta saveur</h1>
<p class="lead">Cinq compotes énergisantes, une seule promesse : te donner envie d'aller plus loin.</p></div></section>
<section class="section"><div class="wrap"><div class="cards">{"".join(card(p) for p in PRODUCTS)}</div></div></section>
<section class="section"><div class="wrap narrow center reveal"><h2>Un doute ?</h2><p class="lead dark">Fraise pour la fraîcheur, Spéculos pour la gourmandise, Pomme pour la simplicité, Caramel pour le réconfort, Miel pour la douceur. Le mieux, c'est encore de toutes les goûter.</p>
<a class="btn btn-dark" href="ou-trouver.html">Où les trouver</a></div></section>''' + newsletter() + foot()
pages["gamme.html"] = g

# ---------- PRODUITS ----------
for i,p in enumerate(PRODUCTS):
    others = [q for q in PRODUCTS if q is not p]
    h = head(f"{p['full']} – Freiz", f"{p['full']} : {p['desc']}", "gamme.html", p["c"], p["d"], "product")
    h += f'''<section class="pdp"><div class="wrap pdp-in">
  <div class="pdp-img"><div class="blob"></div><img src="assets/{p["img"]}" alt="Poche Freiz {p["full"]}"></div>
  <div class="pdp-text">
    <p class="crumbs"><a href="gamme.html">La gamme</a> / {p["name"]}</p>
    <p class="eyebrow">{BOLT} {p["tag"]}</p>
    <h1>{p["full"]}</h1>
    <p class="lead">{p["desc"]}</p>
    <ul class="checks">{"".join(f"<li>{x}</li>" for x in p["pts"])}</ul>
    <div class="chips"><span>Sans sucres ajoutés</span><span>Compote énergisante</span><span>{p["moment"]}</span></div>
    <div class="hero-cta"><a class="btn btn-dark" href="ou-trouver.html">Où la trouver</a><a class="btn btn-ghost" href="energie.html#faq">Une question ?</a></div>
  </div></div></section>
<section class="section"><div class="wrap"><div class="sec-head reveal"><h2>Goûte aussi</h2></div>
<div class="cards four">{"".join(card(q) for q in others)}</div></div></section>''' + foot()
    pages[f"produit-{p['id']}.html"] = h

# ---------- ÉNERGIE (avec FAQ) ----------
faq = [
 ("Qu'est-ce qu'une compote énergisante ?","C'est une compote de fruits pensée pour accompagner l'effort : facile à consommer en poche, gourmande et sans sucres ajoutés."),
 ("Les compotes Freiz contiennent-elles du sucre ajouté ?","Non. Toutes nos compotes sont sans sucres ajoutés, comme indiqué sur chaque poche."),
 ("Quand consommer une Freiz ?","Avant, pendant ou après l'effort, mais aussi au petit-déjeuner ou au goûter. À chacun son moment."),
 ("Faut-il la garder au frais ?","Tu peux la ranger à température ambiante avant ouverture. Une fois ouverte, consomme-la rapidement et conserve-la au frais. Réfère-toi toujours aux indications de la poche."),
 ("Puis-je en donner à mes enfants ?","Freiz est une compote : elle se partage en famille. Vérifie la liste des ingrédients sur la poche en cas d'allergie."),
 ("Où acheter Freiz ?","Rends-toi sur la page « Où trouver » pour connaître les points de vente et nous demander les prochains lieux."),
]
fq = "".join(f"<details class='faq-item reveal'><summary>{q}</summary><p>{a}</p></details>" for q,a in faq)
e = head("L'énergie Freiz – Comment ça marche", "Pourquoi une compote pour l'effort ? Découvre l'énergie Freiz et les réponses à toutes tes questions.", "energie.html", "#79c142", "#1d4a22")
e += f'''<section class="page-hero"><div class="wrap"><p class="eyebrow">{BOLT} L'énergie</p><h1>Du fruit,<br>pas du chimique</h1>
<p class="lead">Freiz, c'est l'énergie des fruits dans une poche. Simple, gourmande, efficace.</p></div></section>
<section class="section"><div class="wrap"><div class="perk-grid three">
<article class="perk reveal"><div class="perk-ic">1</div><h3>Des fruits</h3><p>Une base de compote, avec un vrai goût de fruit ou de gourmandise.</p></article>
<article class="perk reveal"><div class="perk-ic">2</div><h3>Zéro sucre ajouté</h3><p>Pas de sucrage supplémentaire : on laisse la recette parler.</p></article>
<article class="perk reveal"><div class="perk-ic">3</div><h3>Prête à partir</h3><p>Ouvre, savoure, repars. Pas besoin de cuillère ni de bouteille.</p></article></div></div></section>
<section class="section" id="faq"><div class="wrap narrow"><div class="sec-head reveal"><h2>Questions fréquentes</h2></div>{fq}</div></section>''' + newsletter() + foot()
pages["energie.html"] = e

# ---------- HISTOIRE ----------
s = head("Notre histoire – Freiz", "L'histoire de Freiz : des compotes énergisantes nées d'une envie simple, manger mieux et aller plus loin.", "histoire.html", "#f8c01c", "#6e3516")
s += f'''<section class="page-hero"><div class="wrap"><p class="eyebrow">{BOLT} Notre histoire</p><h1>Une idée simple</h1>
<p class="lead">Rendre l'énergie du sport aussi bonne qu'un goûter d'enfance.</p></div></section>
<section class="section"><div class="wrap narrow story">
<p class="reveal big-text">Freiz est né d'un constat : l'énergie pour le sport est souvent trop sucrée, trop chimique et pas très appétissante.</p>
<p class="reveal">Alors on a fait l'inverse. Une compote, comme celles de notre enfance, avec les saveurs qu'on adore : fraise, spéculos, pomme, caramel au beurre salé et miel. Sans sucres ajoutés, dans une poche qu'on glisse partout.</p>
<p class="reveal">Notre mission : donner envie de bouger, de se dépasser et de se faire plaisir en même temps. Que tu coures ton premier 5 km ou que tu vises un record, Freiz t'accompagne.</p></div></section>
<section class="section values"><div class="wrap"><div class="perk-grid three">
<article class="perk reveal"><div class="perk-ic">{BOLT}</div><h3>Énergie</h3><p>On veut que tu ailles plus loin, plus longtemps.</p></article>
<article class="perk reveal"><div class="perk-ic">♥</div><h3>Plaisir</h3><p>Si ce n'est pas bon, on ne le met pas en poche.</p></article>
<article class="perk reveal"><div class="perk-ic">=</div><h3>Simplicité</h3><p>Une recette claire, un geste simple, aucune prise de tête.</p></article></div></div></section>''' + newsletter() + foot()
pages["histoire.html"] = s

# ---------- OÙ TROUVER ----------
w = head("Où trouver Freiz", "Trouve Freiz près de chez toi ou demande-nous les prochains points de vente.", "ou-trouver.html", "#ee961c", "#582c14")
w += f'''<section class="page-hero"><div class="wrap"><p class="eyebrow">{BOLT} Où trouver</p><h1>Freiz arrive<br>près de chez toi</h1>
<p class="lead">Nos points de vente et la boutique en ligne arrivent bientôt. Laisse-nous ton e-mail et on te prévient dès l'ouverture.</p></div></section>
<section class="section"><div class="wrap shops">
 <article class="shop reveal"><h3>🛒 Boutique en ligne</h3><p>Commande tes poches en pack, livrées chez toi.</p><span class="soon">Bientôt</span></article>
 <article class="shop reveal"><h3>🏋️ Salles de sport</h3><p>Des distributeurs et comptoirs dans ta salle.</p><span class="soon">Bientôt</span></article>
 <article class="shop reveal"><h3>🏪 Magasins</h3><p>Supermarchés, magasins de sport et épiceries.</p><span class="soon">Bientôt</span></article>
 <article class="shop reveal"><h3>🏃 Événements</h3><p>On sera sur des courses et événements sportifs.</p><span class="soon">Bientôt</span></article>
</div></section>
<section class="section"><div class="wrap narrow reveal"><div class="sec-head"><h2>Dis-nous où tu veux Freiz</h2></div>
<form class="form" data-mailto="contact@freiz.fr" data-subject="Demande de point de vente Freiz">
 <label>Ton prénom<input name="nom" required></label><label>Ton e-mail<input name="email" type="email" required></label>
 <label>Ville ou magasin souhaité<input name="lieu" required></label>
 <label>Message (facultatif)<textarea name="message" rows="4"></textarea></label>
 <button class="btn btn-dark">Envoyer ma demande</button><p class="form-msg" role="status"></p></form></div></section>''' + foot()
pages["ou-trouver.html"] = w

# ---------- CONTACT ----------
c = head("Contact – Freiz", "Une question, une idée de partenariat ? Écris à l'équipe Freiz.", "", "#e3262f", "#5a1d14")
c += f'''<section class="page-hero"><div class="wrap"><p class="eyebrow">{BOLT} Contact</p><h1>Parlons-nous</h1>
<p class="lead">Une question, un partenariat, un club à équiper ? On répond vite.</p></div></section>
<section class="section"><div class="wrap narrow"><form class="form" data-mailto="contact@freiz.fr" data-subject="Message depuis le site Freiz">
 <label>Ton nom<input name="nom" required></label><label>Ton e-mail<input name="email" type="email" required></label>
 <label>Sujet<select name="sujet"><option>Question générale</option><option>Partenariat</option><option>Presse</option><option>Revendeur</option></select></label>
 <label>Message<textarea name="message" rows="6" required></textarea></label>
 <button class="btn btn-dark">Envoyer</button><p class="form-msg" role="status"></p></form></div></section>''' + foot()
pages["contact.html"] = c

# ---------- MENTIONS ----------
m = head("Mentions légales – Freiz", "Mentions légales du site Freiz.", "", "#79c142", "#1d4a22")
m += '''<section class="page-hero small"><div class="wrap"><h1>Mentions légales</h1></div></section>
<section class="section"><div class="wrap narrow legal-text">
<h2>Éditeur du site</h2><p>Freiz — [raison sociale, forme juridique, capital, adresse, SIRET : à compléter]. Contact : contact@freiz.fr</p>
<h2>Hébergement</h2><p>[Nom et adresse de l'hébergeur : à compléter]</p>
<h2>Données personnelles</h2><p>Les informations saisies dans les formulaires servent uniquement à répondre à ta demande ou à t'envoyer notre actualité. Tu peux demander leur suppression à tout moment à contact@freiz.fr.</p>
<h2>Propriété intellectuelle</h2><p>Les marques, logos, visuels et textes Freiz sont protégés. Toute reproduction sans autorisation est interdite.</p>
</div></section>''' + foot()
pages["mentions-legales.html"] = m

# ---------- 404 ----------
pages["404.html"] = head("Page introuvable – Freiz","Page introuvable","", "#e3262f","#5a1d14") + '''<section class="page-hero"><div class="wrap center"><h1>404</h1><p class="lead">Oups, tu t'es éloigné du parcours.</p><a class="btn btn-dark" href="index.html">Retour à l'accueil</a></div></section>''' + foot()

for name, content in pages.items():
    (ROOT/name).write_text(content, encoding="utf-8")
print(len(pages), "pages générées")
