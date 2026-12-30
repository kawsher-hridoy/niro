"""Seed the optional project guide without changing its visibility or existing content."""

from sqlalchemy import select
from sqlalchemy.orm import Session

from backend.db.models import DocsSection
from backend.db.session import SessionLocal

# Publication settings and team profiles are managed separately by the site administrator.
SECTIONS = (
    (
        "problem",
        "একাধিক রিপোর্ট একসঙ্গে দেখা",
        "একই পরীক্ষা বিভিন্ন সময়ে করালে আগের ফলাফল খুঁজে বের করা কঠিন হতে পারে। "
        "নিরোতে পরীক্ষার তারিখ ধরে ফলাফল তুলনা করা যায়। প্রতিটি ফলাফল থেকে মূল রিপোর্টেও ফিরে যাওয়া যায়।",
    ),
    (
        "solution",
        "রহিমার নমুনা রেকর্ড",
        "রহিমা একটি কাল্পনিক চরিত্র। তাঁর ১৩ মাসের ১০টি নমুনা রিপোর্টে HbA1c ও ক্রিয়েটিনিনের মান কীভাবে বদলেছে তা দেখুন। "
        "সর্বশেষ রিপোর্টে ‘এই রিপোর্টে HbA1c কত?’ প্রশ্নটি করে উত্তরটি মূল রিপোর্টের সঙ্গে মিলিয়ে নিতে পারেন।",
    ),
    (
        "sharing",
        "সম্মতি ও পর্যালোচনা",
        "আলাদা ব্রাউজার প্রোফাইলে নমুনা চিকিৎসকের অ্যাকাউন্ট খুলে কেসটি দেখুন। রোগীর অ্যাকাউন্টে অ্যাক্সেস লগে সেই তথ্য পাওয়া যায়। "
        "নমুনা কেসের অনুমতি প্রথমবার ২৪ ঘণ্টার জন্য দেওয়া হয়। মেয়াদ শেষ হলে বা অনুমতি ফিরিয়ে নিলে ডেমো আবার চালু করলেও অনুমতি ফিরে আসে না।",
    ),
    (
        "architecture",
        "রিপোর্ট থেকে ফলাফল",
        "Next.js দিয়ে তৈরি ওয়েব অ্যাপটি FastAPI ব্যবহার করে। PostgreSQL ডেটাবেসে রিপোর্টের তথ্য ও পরিমাপ থাকে। "
        "মূল ফাইল স্থানীয় ডিস্কে রাখা হয়। ডেমোতে শুধু নির্ধারিত নমুনা রিপোর্ট গ্রহণ করা হয়।",
    ),
    (
        "ai_safety",
        "ব্যাখ্যার সীমা",
        "ডেমোর উত্তর পূর্বনির্ধারিত। আলাদা সেটআপে Azure OpenAI দিয়ে নমুনা নথি বিশ্লেষণ করা যায়। "
        "PDF নথির প্রথম পাঁচ পৃষ্ঠা পর্যন্ত বিশ্লেষণ করা হয়। ব্যাখ্যায় ভুল থাকতে পারে। "
        "এটি রোগনির্ণয় বা চিকিৎসা পরামর্শ নয়।",
    ),
    (
        "security",
        "তথ্য ও গোপনীয়তা",
        "শুধু কৃত্রিম তথ্য ব্যবহার করুন। আসল রোগীর নথি আপলোড করবেন না। নমুনা চিকিৎসক ও নিবন্ধন নম্বরগুলো কাল্পনিক। "
        "ডেমোতে এসএমএস পাঠানো হয় না, নিবন্ধন যাচাই করা হয় না এবং কোনো টাকা লেনদেন হয় না।",
    ),
    (
        "roadmap",
        "বাস্তব ব্যবহারের আগে",
        "চিকিৎসকদের দিয়ে ব্যাখ্যার যথার্থতা পরীক্ষা, পরিচয় যাচাই, তথ্যের সুরক্ষা, ব্যাকআপ ও পুনরুদ্ধারের ব্যবস্থা এবং আইনি পর্যালোচনা প্রয়োজন। "
        "নিরো এখন স্থানীয়ভাবে পরীক্ষা করার জন্য তৈরি একটি প্রোটোটাইপ।",
    ),
)


def seed_docs_content(db: Session) -> int:
    """Populate an empty guide; never overwrite an administrator's edits."""
    if db.scalar(select(DocsSection.id).limit(1)) is not None:
        return 0
    db.add_all(
        DocsSection(section_key=key, title=title, content=content, order=index)
        for index, (key, title, content) in enumerate(SECTIONS, start=1)
    )
    db.flush()
    return len(SECTIONS)


if __name__ == "__main__":
    with SessionLocal.begin() as session:
        added = seed_docs_content(session)
    print(f"Documentation sections added: {added}")
