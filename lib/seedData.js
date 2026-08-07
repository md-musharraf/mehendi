import connectToDatabase from './mongodb';
import Service from '../models/Service';
import ClassItem from '../models/ClassItem';
import Product from '../models/Product';
import Offer from '../models/Offer';
import GalleryItem from '../models/GalleryItem';
import Testimonial from '../models/Testimonial';
import Settings from '../models/Settings';

export {
  defaultServices,
  defaultClasses,
  defaultProducts,
  defaultGallery,
  defaultTestimonials,
  defaultOffers,
  defaultSettings
} from './defaultData';

export async function seedDefaultData() {
  await connectToDatabase();

  const serviceCount = await Service.countDocuments();
  if (serviceCount === 0) {
    await Service.insertMany(defaultServices);
  }

  const classCount = await ClassItem.countDocuments();
  if (classCount === 0) {
    await ClassItem.insertMany(defaultClasses);
  }

  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    await Product.insertMany(defaultProducts);
  }

  const galleryCount = await GalleryItem.countDocuments();
  if (galleryCount === 0) {
    await GalleryItem.insertMany(defaultGallery);
  }

  const testimonialCount = await Testimonial.countDocuments();
  if (testimonialCount === 0) {
    await Testimonial.insertMany(defaultTestimonials);
  }

  const offerCount = await Offer.countDocuments();
  if (offerCount === 0) {
    await Offer.insertMany(defaultOffers);
  }

  const settingsCount = await Settings.countDocuments();
  if (settingsCount === 0) {
    await Settings.create(defaultSettings);
  } else {
    const s = await Settings.findOne({ key: 'site_settings' });
    if (s && (s.businessName === 'Mehendi Art Studio' || s.whatsapp === '+91XXXXXXXXXX' || s.email === 'hello@mehendistudio.com')) {
      s.businessName = 'Nilu Mehendi Art';
      if (s.whatsapp === '+91XXXXXXXXXX') s.whatsapp = '+919204261238';
      if (s.email === 'hello@mehendistudio.com') s.email = 'hello@nilumehendiart.com';
      await s.save();
    }
  }
}
