import s from './styles.module.scss'
import iconHand from '../../assets/exportMoney.svg'
import iconCube from '../../assets/constructor.svg'
import iconWallet from '../../assets/wallet.svg'
import iconPie from '../../assets/Analitics.svg'

const AudienceSection = () => {
    const groups = [
        {
            icon: iconHand,
            title: 'Новички',
            text: 'Хотят простую картинку: сколько вложено и сколько заработано.'
        },
        {
            icon: iconWallet,
            title: 'Инвесторы с несколькими брокерами',
            text: 'Нужно собрать Тинькофф, Сбер, ВТБ и другие счета в одном месте.'
        },
        {
            icon: iconCube,
            title: 'Опытные инвесторы',
            text: 'Смотрят на волатильность, корреляции и структуру портфеля.'
        },
        {
            icon: iconPie,
            title: 'ETF и акции',
            text: 'Следят за диверсификацией по странам и секторам.'
        }
    ]

    return (
        <section className={s.section} aria-labelledby="audience-title">
            <div className={s.container}>
                <h2 id="audience-title" className={s.title}>
                    Для кого Invest Forge
                </h2>
                <div className={s.grid}>
                    {groups.map((g, i) => (
                        <article key={i} className={s.card}>
                            <div className={s.iconWrapper}>
                                <img src={g.icon} alt="" aria-hidden="true" />
                            </div>
                            <h3>{g.title}</h3>
                            <p>{g.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export { AudienceSection }
