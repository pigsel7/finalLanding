import s from './styles.module.scss'
import videoPoster from '../../assets/videoPoster.png'

const VideoSection = () => {
    return (
        <section className={s.section} aria-labelledby="video-title">
            <div className={s.container}>
                <div className={s.textCol}>
                    <h2 id="video-title" className={s.title}>
                        Посмотрите Invest Forge за 60 секунд
                    </h2>
                    <p className={s.lead}>
                        Короткий ролик показывает, как выглядит реальный интерфейс:
                        сбор портфеля, анализ доходности и оценка рисков.
                    </p>
                    {/*<ul className={s.list}>*/}
                    {/*    <li>Сценарий «до / после» портфеля</li>*/}
                    {/*    <li>Живые графики и структура активов</li>*/}
                    {/*    <li>Реальные шаги пользователя в приложении</li>*/}
                    {/*</ul>*/}
                </div>

                <div className={s.videoCol}>
                    <div className={s.videoFrame}>
                        {/* ВАРИАНТ 1: iframe YouTube */}
            {/*            <iframe*/}
            {/*  src="https://youtu.be/5TN2ceppzLk"*/}
            {/*  title="Invest Forge promo"*/}
            {/*  allowFullScreen*/}
            {/*/>*/}

                        <video controls poster={videoPoster}>
              <source src="../../assets/videoAd.mp4" type="video/mp4" />
            </video>

                        {/* Пока можешь оставить только постер */}
                        {/*<img src={videoPoster} alt="Превью рекламного ролика Invest Forge" />*/}
                    </div>
                </div>
            </div>
        </section>
    )
}

export { VideoSection }
