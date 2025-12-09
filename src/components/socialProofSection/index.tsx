import s from './styles.module.scss'

const SocialProofSection = () => {
    const metrics = [
        { value: '500+', label: 'пользователей тестируют Invest Forge' },
        { value: '12', label: 'инструментов в среднем в портфеле' },
        { value: '4.2', label: 'захода в неделю в приложение' }
    ]

    return (
        <section className={s.section} aria-labelledby="social-proof-title">
            <div className={s.container}>
                <h2 id="social-proof-title" className={s.title}>
                    Invest Forge уже помогает инвесторам
                </h2>

                <div className={s.metrics}>
                    {metrics.map((m, i) => (
                        <div key={i} className={s.metric}>
                            <span className={s.metricValue}>{m.value}</span>
                            <span className={s.metricLabel}>{m.label}</span>
                        </div>
                    ))}
                </div>

                <div className={s.testimonials}>
                    <article className={s.card}>
                        <p>«Наконец‑то вижу все брокерские счета и дивиденды в одном месте»</p>
                        <span>Алексей, частный инвестор</span>
                    </article>
                    <article className={s.card}>
                        <p>«Нашла перекос в одном секторе, вовремя ребалансировала портфель»</p>
                        <span>Марина, инвестор ETF</span>
                    </article>
                </div>
            </div>
        </section>
    )
}

export { SocialProofSection }
