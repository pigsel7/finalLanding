import s from './styles.module.scss'
import infographic from './assets/infographic.svg'

const InfographicSection = () => {
    return (
        <section className={s.section} aria-labelledby="infographic-title">
            <div className={s.container}>
                <div className={s.textCol}>
                    <h2 id="infographic-title" className={s.title}>
                        До и после Invest Forge
                    </h2>
                    <p className={s.lead}>
                        Разрозненные активы собираются
                        в структурированный портфель с контролем риска и доходности.
                    </p>
                    {/*<p className={s.note}>*/}
                    {/*    Здесь можно использовать авторскую инфографику в формате SVG или PNG.*/}
                    {/*</p>*/}
                </div>

                <div className={s.imageCol}>
                    <div className={s.infographicFrame}>
                        <img src={infographic} alt="Инфографика до/после Invest Forge" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export { InfographicSection }
