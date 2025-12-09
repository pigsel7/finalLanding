import s from './styles.module.scss'
import iconChart from '../../assets/graphic.svg'
import iconCalendar from '../../assets/calendar.svg'
import iconCube from '../../assets/constructor.svg'
import iconWallet from '../../assets/wallet.svg'

const FeaturesSection = () => {
    const features = [
        {
            icon: iconChart,
            title: 'Аналитический дашборд',
            text: 'Графики доходности, просадок и волатильности по периодам.'
        },
        {
            icon: iconCalendar,
            title: 'Потоки выплат',
            text: 'Динамика дивидендов и купонов по датам и инструментам.'
        },
        {
            icon: iconCube,
            title: 'Структура портфеля',
            text: 'Разбивка по классам активов, валютам и секторам.'
        },
        {
            icon: iconWallet,
            title: 'Кэш и пополнения',
            text: 'Учёт вводов/выводов средств и реальной доходности.'
        }
    ]

    return (
        <section className={s.section} aria-labelledby="features-title">
            <div className={s.container}>
                <h2 id="features-title" className={s.title}>
                    Инструменты для осознанного инвестора
                </h2>

                <div className={s.grid}>
                    {features.map((f, i) => (
                        <article key={i} className={s.card}>
                            <div className={s.iconWrapper}>
                                <img src={f.icon} alt="" aria-hidden="true" />
                            </div>
                            <h3>{f.title}</h3>
                            <p>{f.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export { FeaturesSection }
