// src/components/heroSection/index.tsx
import s from './styles.module.scss'
import heroMock from '../../assets/m3.png'
// import iconHand from '../../assets/exportMoney.svg'
// import iconCube from '../../assets/constructor.svg'
import iconWallet from '../../assets/wallet.svg'
// import iconPie from '../../assets/Analitics.svg'
import iconChart from '../../assets/graphic.svg'
import iconCalendar from '../../assets/calendar.svg'
import logo from '../../assets/logo.svg'

const HeroSection = () => {
    return (
        <section className={s.hero} aria-labelledby="hero-title">
            <header className={s.header}>
                <div className={s.logo}>
                    <img src={logo} alt="" aria-hidden="true" className={s.iconItem} />
                    Invest Forge
                </div>
                <nav className={s.nav}>
                    <button className={s.navLink}>О продукте</button>
                    <button className={s.navLink}>Функции</button>
                    <button className={s.navLink}>FAQ</button>
                    <button className={s.navButton}>Войти</button>
                </nav>
            </header>

            <div className={s.content}>
                <div className={s.textBlock}>
                    <h1 id="hero-title" className={s.title}>
                        Инвестиционный портфель в одной понятной панели
                    </h1>
                    <p className={s.subtitle}>
                        Соберите активы из разных брокеров, посмотрите доходность и риски
                        и примите решение на основе данных, а не интуиции.
                    </p>
                    <div className={s.actions}>
                        <button className={s.primaryCta}>Начать анализ портфеля</button>
                        <button className={s.secondaryCta}>Посмотреть демо</button>
                    </div>

                    <div className={s.iconRow}>
                        <img src={iconChart} alt="" aria-hidden="true" className={s.iconItem} />
                        <img src={iconCalendar} alt="" aria-hidden="true" className={s.iconItem}/>
                        <img src={iconWallet} alt="" aria-hidden="true" className={s.iconItem}/>
                    </div>
                </div>

                <div className={s.preview}>
                    {/* СЮДА МАКЕТ ИНТЕРФЕЙСА */}
                    <div className={s.mockFrame}>
                        <img src={heroMock} alt="Превью интерфейса Invest Forge" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export {HeroSection}
