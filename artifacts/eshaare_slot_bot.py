"""
Eshaare Tours — Slot Alert Telegram Bot (Skeleton)
Ethical alerts only. No auto-booking. No guarantees.

Requirements:
pip install aiogram python-dotenv

Environment variables:
BOT_TOKEN=your_telegram_bot_token
ADMIN_CHAT_ID=optional_admin_telegram_id
"""

import asyncio
import logging
from aiogram import Bot, Dispatcher, Router, F
from aiogram.types import Message, CallbackQuery, InlineKeyboardMarkup, InlineKeyboardButton
from aiogram.filters import Command
from aiogram.fsm.context import FSMContext
from aiogram.fsm.state import State, StatesGroup
from aiogram.fsm.storage.memory import MemoryStorage
import os
from dotenv import load_dotenv

load_dotenv()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

BOT_TOKEN = os.getenv("BOT_TOKEN")
bot = Bot(token=BOT_TOKEN)
dp = Dispatcher(storage=MemoryStorage())
router = Router()

# In production: replace with Supabase / PostgreSQL
user_preferences = {}  # telegram_id -> dict

class PreferenceForm(StatesGroup):
    centre = State()
    destination = State()
    date_window = State()

DISCLAIMER = (
    "\n\n_Eshaare Tours provides availability alerts only. "
    "You book directly on the official VFS/TLS portal. "
    "We do not guarantee slots or visa outcomes._"
)

def main_menu():
    return InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="Set Preferences", callback_data="set_prefs")],
        [InlineKeyboardButton(text="How it works", callback_data="how")],
        [InlineKeyboardButton(text="Document Checklist", callback_data="checklist")],
        [InlineKeyboardButton(text="Talk to Consultant", callback_data="support")],
    ])

@router.message(Command("start"))
async def cmd_start(message: Message):
    text = (
        "Welcome to **Eshaare Slot Alert**.\n\n"
        "I help UAE residents get notified when Schengen appointment slots open "
        "at VFS and related centres in Dubai or Abu Dhabi.\n\n"
        "I send alerts. You book on the official site."
        + DISCLAIMER
    )
    await message.answer(text, reply_markup=main_menu(), parse_mode="Markdown")

@router.callback_query(F.data == "how")
async def how_it_works(callback: CallbackQuery):
    text = (
        "**How Eshaare Slot Alert works:**\n\n"
        "1. Set your centre and destination.\n"
        "2. We monitor for matching openings.\n"
        "3. You receive a Telegram alert with the official link.\n"
        "4. You log in and book immediately on the VFS/TLS site.\n\n"
        "Slots can disappear in minutes. Document readiness is your biggest advantage."
        + DISCLAIMER
    )
    await callback.message.edit_text(text, reply_markup=main_menu(), parse_mode="Markdown")
    await callback.answer()

@router.callback_query(F.data == "set_prefs")
async def start_prefs(callback: CallbackQuery, state: FSMContext):
    await state.set_state(PreferenceForm.centre)
    kb = InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="Dubai", callback_data="centre_dubai")],
        [InlineKeyboardButton(text="Abu Dhabi", callback_data="centre_abudhabi")],
        [InlineKeyboardButton(text="Both / Flexible", callback_data="centre_both")],
    ])
    await callback.message.edit_text("Which application centre are you applying from?", reply_markup=kb)
    await callback.answer()

@router.callback_query(F.data.startswith("centre_"))
async def centre_chosen(callback: CallbackQuery, state: FSMContext):
    centre = callback.data.replace("centre_", "").title()
    await state.update_data(centre=centre)
    await state.set_state(PreferenceForm.destination)
    
    # Common destinations — expand as needed
    destinations = ["Netherlands", "Germany", "Italy", "France", "Portugal", "Spain", "Greece", "Austria"]
    buttons = [[InlineKeyboardButton(text=d, callback_data=f"dest_{d}")] for d in destinations]
    buttons.append([InlineKeyboardButton(text="Other", callback_data="dest_Other")])
    kb = InlineKeyboardMarkup(inline_keyboard=buttons)
    
    await callback.message.edit_text("Which Schengen country are you targeting?", reply_markup=kb)
    await callback.answer()

@router.callback_query(F.data.startswith("dest_"))
async def dest_chosen(callback: CallbackQuery, state: FSMContext):
    dest = callback.data.replace("dest_", "")
    await state.update_data(destination=dest)
    await state.set_state(PreferenceForm.date_window)
    
    kb = InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="Next 1 month", callback_data="window_1m")],
        [InlineKeyboardButton(text="1–3 months", callback_data="window_3m")],
        [InlineKeyboardButton(text="Flexible", callback_data="window_flex")],
    ])
    await callback.message.edit_text("What is your preferred travel window?", reply_markup=kb)
    await callback.answer()

@router.callback_query(F.data.startswith("window_"))
async def window_chosen(callback: CallbackQuery, state: FSMContext):
    window_map = {"window_1m": "Next 1 month", "window_3m": "1–3 months", "window_flex": "Flexible"}
    window = window_map.get(callback.data, "Flexible")
    data = await state.get_data()
    data["window"] = window
    
    user_id = callback.from_user.id
    user_preferences[user_id] = data
    await state.clear()
    
    text = (
        f"**Preferences saved**\n\n"
        f"Centre: {data.get('centre')}\n"
        f"Destination: {data.get('destination')}\n"
        f"Window: {window}\n\n"
        f"I’ll alert you when a matching slot appears.\n"
        f"Update anytime with /preferences."
        + DISCLAIMER
    )
    await callback.message.edit_text(text, reply_markup=main_menu(), parse_mode="Markdown")
    await callback.answer("Saved")

@router.callback_query(F.data == "checklist")
async def checklist(callback: CallbackQuery):
    text = (
        "**Document readiness checklist (example – confirm official list):**\n\n"
        "• Valid passport (usually 6+ months)\n"
        "• Completed application form\n"
        "• Travel medical insurance\n"
        "• Proof of travel / accommodation\n"
        "• Employment or leave letter\n"
        "• Recent bank statements\n"
        "• Photos per specification\n\n"
        "Always verify the latest requirements on the official embassy and VFS website."
        + DISCLAIMER
    )
    await callback.message.edit_text(text, reply_markup=main_menu(), parse_mode="Markdown")
    await callback.answer()

@router.callback_query(F.data == "support")
async def support(callback: CallbackQuery):
    text = (
        "A consultant will assist you shortly.\n\n"
        "You can also reach Eshaare Tours:\n"
        "• Website: eshaareuae.com\n"
        "• WhatsApp / Email available on the site\n\n"
        "Please have your preferred destination ready."
    )
    await callback.message.edit_text(text, reply_markup=main_menu())
    await callback.answer()

# Example function to send an alert (call from your monitoring worker)
async def send_slot_alert(user_id: int, destination: str, centre: str, link: str, extra: str = ""):
    text = (
        f"🟢 **Slot Alert — {destination} ({centre})**\n\n"
        f"{extra}\n\n"
        f"Book here (official): {link}\n\n"
        f"Act quickly — slots are first-come, first-served."
        + DISCLAIMER
    )
    try:
        await bot.send_message(user_id, text, parse_mode="Markdown")
    except Exception as e:
        logger.error(f"Failed to send alert to {user_id}: {e}")

async def main():
    dp.include_router(router)
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())
