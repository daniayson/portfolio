import { useId, useState } from 'react'
import greenIconOpen from '../../assets/figma/takeaway-green-icon-open.svg'
import greenIconClosed from '../../assets/figma/takeaway-green-icon-closed.svg'
import greenChevronOpen from '../../assets/figma/takeaway-green-chevron-open.svg'
import greenChevronClosed from '../../assets/figma/takeaway-green-chevron-closed.svg'
import pinkIconOpen from '../../assets/figma/takeaway-pink-icon-open.svg'
import pinkIconClosed from '../../assets/figma/takeaway-pink-icon-closed.svg'
import pinkChevronOpen from '../../assets/figma/takeaway-pink-chevron-open.svg'
import pinkChevronClosed from '../../assets/figma/takeaway-pink-chevron-closed.svg'
import PaperImg from '../paper/PaperImg'
import './case-study.css'

const ICONS = {
  green: { open: greenIconOpen, closed: greenIconClosed, chevronOpen: greenChevronOpen, chevronClosed: greenChevronClosed },
  pink: { open: pinkIconOpen, closed: pinkIconClosed, chevronOpen: pinkChevronOpen, chevronClosed: pinkChevronClosed },
}

/**
 * Takeaway accordion (395:7278 green, 397:7290 pink). Starts closed; the header button
 * toggles the panel. The panel animates with grid-template-rows 0fr -> 1fr, so any
 * text length or wrap fits without measuring heights.
 */
export default function Takeaway({ title, children, color = 'green', defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`
  const icons = ICONS[color]
  return (
    <div className={`takeaway takeaway--${color} ${open ? 'takeaway--open' : ''}`}>
      <h3 className="takeaway__heading">
        <button
          type="button"
          id={buttonId}
          className="takeaway__title"
          data-cursor="grow"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
        >
          <PaperImg src={open ? icons.open : icons.closed} width="46" height="46" />
          <span className="takeaway__label">{title}</span>
          <img
            className="takeaway__chevron"
            src={open ? icons.chevronOpen : icons.chevronClosed}
            width="16.9953"
            height="9.91488"
            alt=""
          />
        </button>
      </h3>
      <div className="takeaway__panel" id={panelId} role="region" aria-labelledby={buttonId} inert={!open}>
        <div className="takeaway__clip">
          <div className="takeaway__body">
            <p>{children}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
