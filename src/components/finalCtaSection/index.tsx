import s from './styles.module.scss'

const FinalCtaSection = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <section className={s.section} aria-labelledby="final-cta-title">
            <div className={s.container}>
                <h2 id="final-cta-title" className={s.title}>
                    Готовы навести порядок в инвестициях?
                </h2>
                <p className={s.lead}>
                    Подключите свои счета, соберите портфель и посмотрите на него
                    глазами аналитики уже сегодня.
                </p>

                <div className={s.actions}>
                    <button
                        className={s.primaryCta}
                        onClick={scrollToTop}
                    >
                        Начать анализ портфеля
                    </button>
                    <button
                        className={s.secondaryCta}
                        onClick={scrollToTop}
                    >
                        Посмотреть демо
                    </button>
                </div>

                <p className={s.note}>
                    Ваши данные о портфеле остаются конфиденциальными.
                </p>
            </div>
        </section>
    )
}

export { FinalCtaSection }
